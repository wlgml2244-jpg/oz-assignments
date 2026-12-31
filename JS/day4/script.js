const API_URL = 'https://api4.binance.com/api/v3/ticker/24hr';
const STORAGE_KEY = 'favorites';

const rows = document.querySelector('#rows');
const search = document.querySelector('#search');
const allTab = document.querySelector('#all-tab');
const favoriteTab = document.querySelector('#favorite-tab');
const status = document.querySelector('#status');
const empty = document.querySelector('#empty');

let tickers = [];
let favoriteOnly = false;
let favorites = loadFavorites();
let inFlight = false;
let retryAt = 0;
const rowCache = new Map();

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return new Set(Array.isArray(saved) ? saved.filter((s) => typeof s === 'string') : []);
  } catch {
    return new Set();
  }
}

function toggleFavorite(symbol) {
  if (favorites.has(symbol)) favorites.delete(symbol);
  else favorites.add(symbol);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...favorites]));
  } catch {
    status.textContent = '브라우저 저장소에 관심항목을 저장하지 못했습니다.';
    status.classList.add('error');
  }
  render();
}

function formatPrice(value) {
  const number = Number(value);
  return Number.isFinite(number)
    ? number.toLocaleString('en-US', { maximumFractionDigits: 8 })
    : '—';
}

function createRow(symbol) {
  const tr = document.createElement('tr');
  const cells = Array.from({ length: 6 }, () => document.createElement('td'));
  const star = document.createElement('button');
  star.type = 'button';
  star.className = 'star';
  star.addEventListener('click', () => toggleFavorite(symbol));
  cells[0].append(star);
  cells[1].className = 'symbol';
  tr.append(...cells);
  return { tr, cells, star };
}

function render() {
  const query = search.value.trim().toUpperCase();
  const visible = tickers.filter((item) =>
    item.symbol.includes(query) && (!favoriteOnly || favorites.has(item.symbol))
  );
  const visibleSymbols = new Set(visible.map((item) => item.symbol));

  // 화면에 남아 있는 행은 재사용하여 매초 버튼의 포커스를 유지합니다.
  for (const [symbol, entry] of rowCache) {
    if (!visibleSymbols.has(symbol)) {
      entry.tr.remove();
      rowCache.delete(symbol);
    }
  }
  visible.forEach((item, index) => {
    let entry = rowCache.get(item.symbol);
    if (!entry) {
      entry = createRow(item.symbol);
      rowCache.set(item.symbol, entry);
    }
    const { tr, cells, star } = entry;
    const selected = favorites.has(item.symbol);
    star.textContent = selected ? '★' : '☆';
    star.setAttribute('aria-pressed', String(selected));
    star.setAttribute('aria-label', item.symbol + (selected ? ' 관심 해제' : ' 관심 추가'));
    cells[1].textContent = item.symbol;
    cells[2].textContent = formatPrice(item.lastPrice);
    const change = Number(item.priceChangePercent);
    cells[3].textContent = Number.isFinite(change)
      ? (change >= 0 ? '+' : '') + change.toFixed(2) + '%' : '—';
    cells[3].className = change > 0 ? 'up' : change < 0 ? 'down' : 'flat';
    cells[4].textContent = formatPrice(item.highPrice);
    cells[5].textContent = formatPrice(item.lowPrice);
    if (rows.children[index] !== tr) rows.insertBefore(tr, rows.children[index] || null);
  });
  empty.hidden = visible.length > 0 || tickers.length === 0 && !favoriteOnly && !query;
}

function setTab(onlyFavorites) {
  favoriteOnly = onlyFavorites;
  allTab.classList.toggle('active', !onlyFavorites);
  favoriteTab.classList.toggle('active', onlyFavorites);
  allTab.setAttribute('aria-pressed', String(!onlyFavorites));
  favoriteTab.setAttribute('aria-pressed', String(onlyFavorites));
  render();
}

async function fetchPrices() {
  if (inFlight || Date.now() < retryAt || document.hidden) return;
  inFlight = true;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(API_URL, { signal: controller.signal, cache: 'no-store' });
    if (response.status === 429 || response.status === 418) {
      const seconds = Number(response.headers.get('Retry-After'));
      retryAt = Date.now() + (seconds > 0 ? seconds : 60) * 1000;
      throw new Error('요청 제한으로 잠시 후 다시 시도합니다.');
    }
    if (!response.ok) throw new Error('API 응답 오류 (' + response.status + ')');
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('API 응답 형식이 올바르지 않습니다.');
    tickers = data.filter((item) => typeof item.symbol === 'string' && item.symbol.endsWith('USDT'));
    render();
    status.classList.remove('error');
    status.textContent = '최근 갱신 ' + new Date().toLocaleTimeString('ko-KR') + ' · ' + tickers.length + '개 종목';
  } catch (error) {
    status.classList.add('error');
    status.textContent = '가격 갱신 실패. ' + (error.name === 'AbortError' ? '응답 시간이 초과되었습니다.' : error.message) +
      ' 네트워크와 API 접근 상태를 확인해 주세요.' + (tickers.length ? ' 이전 가격이 표시됩니다.' : '');
  } finally {
    clearTimeout(timeout);
    inFlight = false;
  }
}

search.addEventListener('input', render);
allTab.addEventListener('click', () => setTab(false));
favoriteTab.addEventListener('click', () => setTab(true));
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) fetchPrices();
});

fetchPrices();
// 1초마다 갱신을 시도합니다. 이전 요청이 진행 중이면 중복 요청하지 않습니다.
setInterval(fetchPrices, 1000);

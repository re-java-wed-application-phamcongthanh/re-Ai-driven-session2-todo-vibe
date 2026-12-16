'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed)) {
    const maxId = parsed.reduce((m, t) => Math.max(m, t.id || 0), 0);
    return { nextId: maxId + 1, items: parsed };
  }
  return {
    nextId: Number.isInteger(parsed.nextId) ? parsed.nextId : 1,
    items: Array.isArray(parsed.items) ? parsed.items : [],
  };
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parsePositiveId(raw) {
  if (!raw || !/^\d+$/.test(raw)) return null;
  const id = Number(raw);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function isValidDateString(dateStr) {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  if (m < 1 || m > 12 || d < 1 || d > 31) {
    return false;
  }
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() + 1 === m &&
    dt.getUTCDate() === d
  );
}

const [, , command, ...args] = process.argv;

if (command === 'add') {
  const title = args[0];
  if (typeof title !== 'string' || title.trim() === '' || title === '--due') {
    fail('Tên việc không được rỗng.');
  }
  let due = null;
  if (args.length > 1) {
    if (args[1] === '--due') {
      const dueArg = args[2];
      if (!isValidDateString(dueArg) || args.length > 3) {
        fail('Ngày hạn không hợp lệ. Dùng định dạng YYYY-MM-DD.');
      }
      due = dueArg;
    } else {
      fail('Tham số không hợp lệ.');
    }
  }
  const cleanTitle = title.trim();
  const data = loadData();
  const item = { id: data.nextId, title: cleanTitle, done: false };
  if (due !== null) {
    item.due = due;
  }
  data.nextId += 1;
  data.items.push(item);
  saveData(data);
  console.log(`Đã thêm #${item.id}: ${item.title}`);
} else if (command === 'list') {
  const data = loadData();
  if (data.items.length === 0) {
    console.log('Chưa có việc nào.');
  } else {
    const sorted = [...data.items].sort((a, b) => a.id - b.id);
    for (const item of sorted) {
      const mark = item.done ? 'x' : ' ';
      const dueSuffix = item.due ? ` (hạn ${item.due})` : '';
      console.log(`#${item.id} [${mark}] ${item.title}${dueSuffix}`);
    }
  }
} else if (command === 'done') {
  const id = parsePositiveId(args[0]);
  if (id === null) {
    fail('Số việc không hợp lệ.');
  }
  const data = loadData();
  const item = data.items.find(t => t.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.done = true;
  saveData(data);
  console.log(`Đã xong #${item.id}: ${item.title}`);
} else if (command === 'rename') {
  const id = parsePositiveId(args[0]);
  if (id === null) {
    fail('Số việc không hợp lệ.');
  }
  const newTitle = args[1];
  if (typeof newTitle !== 'string' || newTitle.trim() === '') {
    fail('Tên việc mới không được rỗng.');
  }
  const data = loadData();
  const item = data.items.find(t => t.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.title = newTitle.trim();
  saveData(data);
  console.log(`Đã đổi tên #${item.id}: ${item.title}`);
} else if (command === 'delete') {
  const id = parsePositiveId(args[0]);
  if (id === null) {
    fail('Số việc không hợp lệ.');
  }
  const data = loadData();
  const idx = data.items.findIndex(t => t.id === id);
  if (idx === -1) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  const [removed] = data.items.splice(idx, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
} else {
  fail('Lệnh không hợp lệ. Dùng: add, list, done, rename, delete.');
}

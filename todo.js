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

const [, , command, ...args] = process.argv;

if (command === 'add') {
  const title = args[0];
  if (typeof title !== 'string' || title.trim() === '') {
    fail('Tên việc không được rỗng.');
  }
  const cleanTitle = title.trim();
  const data = loadData();
  const item = { id: data.nextId, title: cleanTitle, done: false };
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
      console.log(`#${item.id} [${mark}] ${item.title}`);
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
} else {
  fail('Lệnh không hợp lệ. Dùng: add, list, done, rename.');
}

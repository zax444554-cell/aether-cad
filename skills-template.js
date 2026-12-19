window.DEFAULT_ROWS = [
  { name: "Сила", stat: "str", has_bonus: false, bonus: "+0", visible: true },
  { name: "Атлетика", stat: "str", has_bonus: false, bonus: "+0", visible: true },
  { name: "Спритність", stat: "dex", has_bonus: false, bonus: "+0", visible: true },
  { name: "Акробатика", stat: "dex", has_bonus: false, bonus: "+0", visible: true },
  { name: "Скритність", stat: "dex", has_bonus: false, bonus: "+0", visible: true },
  { name: "Спритність рук", stat: "dex", has_bonus: false, bonus: "+0", visible: true },
  { name: "Статура", stat: "con", has_bonus: false, bonus: "+0", visible: true },
  { name: "Інтелект", stat: "intel", has_bonus: false, bonus: "+0", visible: true },
  { name: "Аркана", stat: "intel", has_bonus: false, bonus: "+0", visible: true },
  { name: "Історія", stat: "intel", has_bonus: false, bonus: "+0", visible: true },
  { name: "Природа", stat: "intel", has_bonus: false, bonus: "+0", visible: true },
  { name: "Релігія", stat: "intel", has_bonus: false, bonus: "+0", visible: true },
  { name: "Розслідування", stat: "intel", has_bonus: false, bonus: "+0", visible: true },
  { name: "Мудрість", stat: "wis", has_bonus: false, bonus: "+0", visible: true },
  { name: "Виживання", stat: "wis", has_bonus: false, bonus: "+0", visible: true },
  { name: "Медицина", stat: "wis", has_bonus: false, bonus: "+0", visible: true },
  { name: "Прозорливість", stat: "wis", has_bonus: false, bonus: "+0", visible: true },
  { name: "Сприйняття", stat: "wis", has_bonus: false, bonus: "+0", visible: true },
  { name: "Тварини", stat: "wis", has_bonus: false, bonus: "+0", visible: true },
  { name: "Харизма", stat: "cha", has_bonus: false, bonus: "+0", visible: true },
  { name: "Виступ", stat: "cha", has_bonus: false, bonus: "+0", visible: true },
  { name: "Залякування", stat: "cha", has_bonus: false, bonus: "+0", visible: true },
  { name: "Обман", stat: "cha", has_bonus: false, bonus: "+0", visible: true },
  { name: "Переконання", stat: "cha", has_bonus: false, bonus: "+0", visible: true },
  { name: "Воля", stat: "will", has_bonus: false, bonus: "+0", visible: true },
  { name: "Концентрація", stat: "will", has_bonus: false, bonus: "+0", visible: true },
  { name: "Стійкість", stat: "will", has_bonus: false, bonus: "+0", visible: true }
];

window.mergeRowsWithDefaults = function (saved) {
  const defs = window.DEFAULT_ROWS || [];
  const list = Array.isArray(saved) ? saved : [];
  const map = new Map(list.map(r => [r.name, r]));
  const base = defs.map(d => {
    const ov = map.get(d.name);
    return ov ? { ...d, ...ov, name: d.name } : { ...d };
  });
  const extra = list.filter(r => r?.name && !defs.some(d => d.name === r.name));
  return [...base, ...extra];
};

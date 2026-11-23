export const renderNestedList = (data: object): HTMLUListElement => {
  const ancestors = new WeakSet<object>();

  const renderList = (collection: object): HTMLUListElement => {
    const list = document.createElement("ul");
    const isArray = Array.isArray(collection);

    ancestors.add(collection);

    for (const [key, value] of Object.entries(collection)) {
      const item = document.createElement("li");
      const label = isArray ? `[${key}]` : key;

      item.textContent = `${label}: `;

      if (value !== null && typeof value === "object") {
        if (ancestors.has(value)) {
          item.textContent += "[циклічне посилання]";
        } else if (Object.keys(value).length === 0) {
          item.textContent += Array.isArray(value) ? "[]" : "{}";
        } else {
          item.appendChild(renderList(value));
        }
      } else {
        item.textContent +=
          typeof value === "string" ? JSON.stringify(value) : String(value);
      }

      list.appendChild(item);
    }

    ancestors.delete(collection);
    return list;
  };

  return renderList(data);
};

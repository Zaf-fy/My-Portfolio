const { stringify } = require("csv-stringify/sync");

const exportToCsv = (data, columns) => {
  if (!data || !Array.isArray(data) || data.length === 0) {
    return "";
  }

  return stringify(data, {
    header: true,
    columns: columns || Object.keys(data[0])
  });
};

module.exports = {
  exportToCsv
};

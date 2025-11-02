const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) {
    return [];
  }

  ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let currentRange = [...ranges[0]];
  for (let i = 1; i < ranges.length; i++) {
    const range = ranges[i];

    if (range[0] <= currentRange[1] + threshold) {
      currentRange[1] = Math.max(currentRange[1], range[1]);
    } else {
      merged.push(currentRange);
      currentRange = [...range];
    }
  }

  merged.push(currentRange);

  return merged;
};

module.exports = {
  mergeTimeRanges
};
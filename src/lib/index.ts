/**
 * 获取body的缩放比例
 * @returns 缩放比例
 */
export const getBodyScale = () => {
  const style = window.getComputedStyle(document.body);
  const matrix = style.transform;

  if (matrix === 'none' || !matrix) {
    return 1;
  }

  const values = matrix.split('(')[1].split(')')[0].split(',');
  const x = parseFloat(values[0])

  return x
}

export const mvw = (px: number) => {
  return `${px / 375 * 100}vw`
}
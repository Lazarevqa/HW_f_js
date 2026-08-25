// Функция принимает произвольное количество чисел и возвращает объект
// с минимальным, максимальным и средним арифметическим (округлённым до 2 знаков).
function getArrayParams(...arr) {
  if (arr.length === 0) {
    return { min: undefined, max: undefined, avg: undefined };
  }

  let min = Infinity;
  let max = -Infinity;
  let sum = 0;

  // Проходим по массиву, обновляя min, max и накапливая сумму.
  for (let i = 0; i < arr.length; i++) {
    const value = arr[i];
    if (value < min) {
      min = value;
    }
    if (value > max) {
      max = value;
    }
    sum += value;
  }

  // Вычисляем среднее и округляем до двух знаков.
  const avg = Number((sum / arr.length).toFixed(2));
  return { min: min, max: max, avg: avg };
}

// 1. Сумма элементов массива
function summElementsWorker(...arr) {
  if (arr.length === 0) {
    return 0;
  }
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

// 2. Разница между максимальным и минимальным элементами
function differenceMaxMinWorker(...arr) {
  if (arr.length === 0) {
    return 0;
  }
  let max = -Infinity;
  let min = Infinity;
  for (let i = 0; i < arr.length; i++) {
    const value = arr[i];
    if (value > max) {
      max = value;
    }
    if (value < min) {
      min = value;
    }
  }
  return max - min;
}

// 3. Разница между суммой чётных и суммой нечётных элементов
function differenceEvenOddWorker(...arr) {
  if (arr.length === 0) {
    return 0;
  }
  let sumEven = 0;
  let sumOdd = 0;
  for (let i = 0; i < arr.length; i++) {
    const value = arr[i];
    if (value % 2 === 0) {
      sumEven += value;
    } else {
      sumOdd += value;
    }
  }
  return sumEven - sumOdd;
}

// 4. Среднее арифметическое чётных элементов
function averageEvenElementsWorker(...arr) {
  if (arr.length === 0) {
    return 0;
  }
  let sumEven = 0;
  let countEven = 0;
  for (let i = 0; i < arr.length; i++) {
    const value = arr[i];
    if (value % 2 === 0) {
      sumEven += value;
      countEven++;
    }
  }
  // Если нет чётных элементов, возвращаем 0
  if (countEven === 0) {
    return 0;
  }
  return sumEven / countEven;
}

// Функция-агрегатор: принимает массив массивов и функцию-насадку,
// возвращает максимальный результат применения насадки к каждому подмассиву.
function makeWork(arrOfArr, func) {
  // Если массив пуст или не передан, возвращаем 0 (по аналогии с предыдущими функциями)
  if (!arrOfArr || arrOfArr.length === 0) {
    return 0;
  }

  let max = -Infinity;

  for (let i = 0; i < arrOfArr.length; i++) {
    // Передаём каждый подмассив как отдельные аргументы через spread-оператор
    const result = func(...arrOfArr[i]);
    if (result > max) {
      max = result;
    }
  }

  return max;
}
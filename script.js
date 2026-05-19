const inputElements = document.querySelectorAll(".card__input");
const submitButton = document.querySelector(".card__button");

const validateDay = (day) => day && day > 0 && day <= 31;
const validateMonth = (month) => month && month > 0 && month <= 12;
const validateYear = (year) => {
  const currentYear = new Date().getFullYear();
  return year && year > 0 && year <= currentYear;
};

const isDateValid = (dayElement, monthElement, yearElement) => {
  const d = Number(dayElement.value);
  const m = Number(monthElement.value);
  const y = Number(yearElement.value);

  let isStructureValid = [true, true, true];

  if (!validateDay(d)) {
    dayElement.classList.add("card__input--error");
    isStructureValid[0] = false;
  } else {
    dayElement.classList.remove("card__input--error");
  }

  if (!validateMonth(m)) {
    monthElement.classList.add("card__input--error");
    isStructureValid[1] = false;
  } else {
    monthElement.classList.remove("card__input--error");
  }

  if (!validateYear(y)) {
    yearElement.classList.add("card__input--error");
    isStructureValid[2] = false;
  } else {
    yearElement.classList.remove("card__input--error");
  }

  if (!isStructureValid.every(Boolean)) return false;

  const testDate = new Date();
  testDate.setFullYear(y, m - 1, d);

  if (
    testDate.getFullYear() !== y ||
    testDate.getMonth() !== m - 1 ||
    testDate.getDate() !== d
  ) {
    dayElement.classList.add("card__input--error");
    monthElement.classList.add("card__input--error");
    return false;
  }

  const today = new Date();
  if (testDate > today) {
    dayElement.classList.add("card__input--error");
    monthElement.classList.add("card__input--error");
    yearElement.classList.add("card__input--error");
    return false;
  }

  return true;
};

const calculateAge = (year, month, day) => {
  const today = new Date();
  const birthDate = new Date();
  birthDate.setFullYear(Number(year), Number(month) - 1, Number(day));

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }
  return age;
};

const onClickHandler = () => {
  const dayElement = document.querySelector('.card__input[name="day"]');
  const monthElement = document.querySelector('.card__input[name="month"]');
  const yearElement = document.querySelector('.card__input[name="year"]');
  const resultElement = document.querySelector(".card__resultValue");

  if (!isDateValid(dayElement, monthElement, yearElement)) {
    resultElement.textContent = "--";
    return;
  }

  resultElement.textContent = calculateAge(
    yearElement.value,
    monthElement.value,
    dayElement.value,
  );
};

inputElements.forEach((item) => {
  item.addEventListener(
    "keydown",
    (event) => event.key === "Enter" && onClickHandler(),
  );
});

submitButton.addEventListener("click", onClickHandler);

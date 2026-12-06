let formState = { email: '', message: '' };
const key = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
const email = document.querySelector('[name="email"]');
const message = document.querySelector('[name="message"]');
const savedFormState = localStorage.getItem(key);

if (savedFormState) {
  formState = JSON.parse(savedFormState);
  email.value = formState.email;
  message.value = formState.message;
}

const onSubmit = event => {
  event.preventDefault();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
  } else {
    console.log(formState);
    localStorage.removeItem(key);
    form.reset();
    formState = { email: '', message: '' };
  }
};

const onInput = event => {
  const { name, value } = event.target;
  formState[name] = value.trim();
  const json = JSON.stringify(formState);
  console.log(formState);
  localStorage.setItem(key, json);
};

form.addEventListener('input', onInput);
form.addEventListener('submit', onSubmit);

export function describeAuthError(error) {
  switch (error.code) {
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "";
    case "auth/popup-blocked":
      return "Браузер заблокировал окно входа. Разрешите всплывающие окна для этого сайта.";
    case "auth/account-exists-with-different-credential":
      return "Аккаунт с этой почтой уже создан через другой способ входа. Войдите тем способом, которым пользовались раньше.";
    case "auth/unauthorized-domain":
      return "Этот домен не разрешён: добавьте его в Authentication → Settings → Authorized domains.";
    case "auth/operation-not-allowed":
      return "Этот способ входа не включён в Authentication → Sign-in method.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Неверная почта или пароль.";
    case "auth/email-already-in-use":
      return "Аккаунт с такой почтой уже есть. Нажмите «Войти по почте».";
    case "auth/invalid-email":
      return "Почта введена неправильно.";
    case "auth/weak-password":
      return "Слишком простой пароль: нужно не меньше 6 символов.";
    case "auth/too-many-requests":
      return "Слишком много попыток. Подождите немного и попробуйте снова.";
    default:
      return `Не удалось войти: ${error.message}`;
  }
}

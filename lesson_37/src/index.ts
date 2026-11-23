// CRUD - READ (GET), DELETE (DELETE), UPDATE (PUT, PATCH), CREATE (POST)
import "@/scss/vendor/_bootstrap.scss";
import "@/scss/main.scss";
import { service } from "@/api/service";
import { renderNestedList } from "@/utils/renderNestedList";
import type { User } from "@/types/user";

// as — лише обіцянка для TS: якщо елемента немає, код впаде пізніше з "Cannot read properties of null".
// Краще перевіряти один раз при отриманні через хелпер — тоді помилка одразу й зрозуміла:
// const getElement = <T extends Element>(selector: string): T => {
//   const element = document.querySelector<T>(selector);
//   if (!element) throw new Error(`Елемент ${selector} не знайдено`);
//   return element;
// };
// const btnGetUsers = getElement<HTMLButtonElement>(`#btnGetUsers`);
const btnGetUsers = document.querySelector(`#btnGetUsers`) as HTMLButtonElement;
const sectionUsers = document.querySelector(`#sectionUsers`) as HTMLElement;
const sectionUser = document.querySelector(`#sectionUser`) as HTMLElement;
const userForm = document.querySelector(`#userForm`) as HTMLFormElement;
const userFormName = document.querySelector(`#userFormName`) as HTMLInputElement;
const userFormEmail = document.querySelector(`#userFormEmail`) as HTMLInputElement;

btnGetUsers.addEventListener(`click`, async () => {
  renderUsersList();
});

const renderUsersList = async (): Promise<void> => {
  const users = await service.getAll();

  const ul = document.createElement(`ul`);
  ul.className = `list`;
  ul.id = `userList`;
  sectionUsers.append(ul);

  users.forEach((user) => {
    renderUsersListItem(user, ul);
  });
};

const updateUsersListItem = (user: User, li: HTMLLIElement): void => {
  li.innerHTML = ``;
  renderUserListItemContent(user, li);
};

const renderUsersListItem = (user: User, ul: HTMLUListElement): void => {
  const li = document.createElement(`li`);
  li.className = `list__item`;
  renderUserListItemContent(user, li);
  ul.append(li);
};

const renderUserListItemContent = (user: User, li: HTMLLIElement): void => {
  const spanUserName = document.createElement(`span`);
  spanUserName.className = `item__name`;
  spanUserName.innerHTML = user.name;
  li.append(spanUserName);

  const spanUserEmail = document.createElement(`span`);
  spanUserEmail.className = `item__email`;
  spanUserEmail.innerHTML = user.email;
  li.append(spanUserEmail);

  const btnDelete = document.createElement(`button`);
  btnDelete.className = `btn btn-sm btn-outline-danger`;
  btnDelete.innerHTML = `Delete`;
  btnDelete.addEventListener(`click`, () => {
    handleUserDelete(user, li);
  });
  li.append(btnDelete);

  const btnChangeName = document.createElement(`button`);
  btnChangeName.className = `btn btn-sm btn-outline-secondary`;
  btnChangeName.innerHTML = `Change name`;
  btnChangeName.addEventListener(`click`, () => {
    handleChangeName(user, spanUserName, li);
  });
  li.append(btnChangeName);

  const btnChangeEmail = document.createElement(`button`);
  btnChangeEmail.className = `btn btn-sm btn-outline-secondary`;
  btnChangeEmail.innerHTML = `Change email`;
  btnChangeEmail.addEventListener(`click`, () => {
    handleChangeEmail(user);
  });
  li.append(btnChangeEmail);

  const btnReadMore = document.createElement(`button`);
  btnReadMore.className = `btn btn-sm btn-outline-primary`;
  btnReadMore.innerHTML = `Read more`;
  btnReadMore.addEventListener(`click`, () => {
    handleUserInfo(user.id);
  });
  li.append(btnReadMore);
};

const handleUserInfo = async (id: string, onlyIfShown = false, isDeleted = false): Promise<void> => {
  try {
    if (onlyIfShown && sectionUser.dataset.user !== id) return;

    if (isDeleted) {
      sectionUser.innerHTML = ``;
      delete sectionUser.dataset.user;
      return;
    }

    const userInfo = await service.getById(id);
    const ul = renderNestedList(userInfo);

    sectionUser.innerHTML = ``;
    sectionUser.dataset.user = id;
    sectionUser.append(ul);
  } catch (error) {
    console.error(error);
  }
};

const handleUserDelete = async (user: User, li: HTMLLIElement): Promise<void> => {
  try {
    await service.delete(user.id);
    li.remove();
    handleUserInfo(user.id, true, true);
  } catch (error) {
    console.error(error);
    li.classList.add(`error`);
  }
};

const handleChangeName = async (user: User, spanUserName: HTMLSpanElement, li: HTMLLIElement): Promise<void> => {
  try {
    // prompt повертає string | null: null — якщо натиснули «Скасувати»
    const newUserName = prompt(`Enter new name`, user.name);
    if (!newUserName) return;

    const updatedUser = await service.put(user.id, { name: newUserName });
    updateUsersListItem(updatedUser, li);
    handleUserInfo(updatedUser.id, true);
  } catch (error) {
    console.error(error);
    spanUserName.classList.add(`error`);
  }
};

const handleChangeEmail = async (user: User): Promise<void> => {
  try {
    const newUserEmail = prompt(`Enter new email`, user.email);
    if (!newUserEmail) return;

    const updatedUser = await service.put(user.id, { email: newUserEmail });

    const userList = document.querySelector(`#userList`);
    if (userList) {
      userList.remove();
      renderUsersList();
    }
    handleUserInfo(updatedUser.id, true);
  } catch (error) {
    console.error(error);
  }
};

userForm.addEventListener(`submit`, async (event) => {
  event.preventDefault();

  const user = {
    name: userFormName.value,
    email: userFormEmail.value,
  };

  const createdUser = await service.post(user);

  const userList = document.querySelector<HTMLUListElement>(`#userList`);

  if (!userList) {
    renderUsersList();
  } else {
    renderUsersListItem(createdUser, userList);
  }
});

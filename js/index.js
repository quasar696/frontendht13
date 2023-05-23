const url = "https://random-data-api.com/api/v2/users?size=10";

const createUserMarkup = (user, container) => {
  const userDiv = document.createElement("div");
  const userPhoto = document.createElement("img");
  const userInfoDiv = document.createElement("div");
  const userCover = document.createElement("div");
  const userName = document.createElement("h2");
  const userEmail = document.createElement("p");
  const userAddress = document.createElement("p");
  const userSubscription = document.createElement("p");

  userDiv.classList.add("user");
  userPhoto.classList.add("user-avatar");
  userInfoDiv.classList.add("user-info");
  userCover.classList.add("user-cover");
  userName.classList.add("user-name");
  userEmail.classList.add("user-email");
  userAddress.classList.add("user-text");
  userSubscription.classList.add("user-subscription");

  userDiv.appendChild(userPhoto);
  userDiv.appendChild(userInfoDiv);
  userDiv.appendChild(userCover);
  userCover.appendChild(userPhoto);
  userInfoDiv.appendChild(userName);
  userInfoDiv.appendChild(userEmail);
  userInfoDiv.appendChild(userAddress);
  userInfoDiv.appendChild(userSubscription);

  userPhoto.src = user.avatar;
  userPhoto.alt = `${user.first_name} ${user.last_name}`;

  userName.textContent = `${user.first_name} ${user.last_name}`;
  userEmail.textContent = user.email;
  userAddress.textContent = `${user.address.city}, ${user.address.state} ${user.address.zip_code}`;
  userSubscription.textContent = `Subscription: ${user.subscription.plan}`;

  userDiv.appendChild(userInfoDiv);

  container.appendChild(userDiv);
};

const loadUsers = async () => {
  try {
    const res = await fetch(url);
    const users = await res.json();
    const usersContainer = document.getElementById("users");
    users.map((user) => {
      createUserMarkup(user, usersContainer);
    });
  } catch (e) {
    console.error(e);
  }
};

loadUsers();

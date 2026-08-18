const popup = document.querySelector("#popup_user");
const popupCard = document.querySelector("#popup_card");
const userInfoEdit = document.querySelector(".user_info_edit");
const cardInfoEdit = document.querySelector(".top_button");
const popupClose = popup.querySelector(".popup_close_user");
const popupCloseCard = popupCard.querySelector(".popup_close_card");
const card_template = document.querySelector("#card_template");
const container = document.querySelector(".card_container");
const searchInput = document.querySelector("#search_input");
const layoutSelect = document.querySelector("#layout_select");
const sortToggle = document.querySelector("#sort_toggle");
const formButtonUser = document.querySelector("#form_button-user");
const formButtonCard = document.querySelector("#form_button-card");
const userInfoName = document.querySelector(".profile_name");
const userInfoDescription = document.querySelector(".profile_description");

// ======= FORMULARIOS Y PREVIEW =======
const formProfile = document.querySelector("#form-profile");
const profileNameInput = document.querySelector("#profile_name_input");
const profileDescriptionInput = document.querySelector(
  "#profile_description_input",
);
const profileImageInput = document.querySelector("#profile_image_input");
const previewProfileImage = document.querySelector("#preview_profile_image");
const previewProfileName = document.querySelector("#preview_profile_name");
const previewProfileDescription = document.querySelector(
  "#preview_profile_description",
);

const formChar = document.querySelector("#form-player");
const cardTitleInput = document.querySelector("#card_title_input");
const cardImageInput = document.querySelector("#card_image_input");
const cardDescriptionInput = document.querySelector("#card_description_input");
const cardYearInput = document.querySelector("#card_year_input");
const previewCardImage = document.querySelector("#preview_card_image");
const previewCardTitle = document.querySelector("#preview_card_title");
const previewCardDesc = document.querySelector("#preview_card_desc");
const previewCardYear = document.querySelector("#preview_card_year");

const sortLabelOld = document.querySelector("#sort_label_old");
const sortLabelNew = document.querySelector("#sort_label_new");
const toast = document.querySelector("#toast");
let pendingScrollId = null;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timerId);
  showToast.timerId = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

const data = [
  {
    title: "Mustang 1965 Fastback",
    link: "https://images.mecum.com/image/upload/c_fill,f_auto,g_center,q_auto,w_1600,h_899/v1733415126/auctions/SC25/1136384/974914.jpg?",
    description: "1965 Ford Mustang Fastback",
    likes: 214,
    comments: 18,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Shelby GT350",
    link: "https://dealeraccelerate-all.s3.amazonaws.com/canepa/images/5/0/2/502/9122_65_shelby_gt350_01.jpg?AWSAccessKeyId=AKIAI7H25DZUWK7X4E3A&Signature=7vpx0vnkqxdE2qcfFqqxGwqHMD4%3D&Expires=2147385600",
    description: "1965 Shelby GT350",
    likes: 342,
    comments: 27,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Shelby GT500",
    link: "https://static1.topspeedimages.com/wordpress/wp-content/uploads/2023/09/1106516_11.jpeg",
    description: "1967 Shelby GT500",
    likes: 486,
    comments: 33,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Eleanor Tribute",
    link: "https://www.mustangspecs.com/wp-content/uploads/2023/10/Ford_Mustang_GT500_Eleanor-102-tiny-2048x0-1.jpg",
    description: "1967 Shelby GT500 Eleanor Tribute",
    likes: 298,
    comments: 22,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang California Special",
    link: "https://thumbor-production-auction.hemmings.com/239229/68-mustang-gtcs.jpg",
    description: "1968 Mustang California Special",
    likes: 190,
    comments: 12,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Boss 429",
    link: "https://www.mustangspecs.com/wp-content/uploads/2020/06/1969-Boss-429.jpg",
    description: "1969 Mustang Boss 429",
    likes: 403,
    comments: 29,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Mach 1",
    link: "https://www.beverlyhillscarclub.com/galleria_images/14878/14878_main_l.jpg",
    description: "1969 Mustang Mach 1",
    likes: 266,
    comments: 21,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Boss 302",
    link: "https://barnfinds.com/wp-content/uploads/2023/08/1969-Ford-Mustang-Boss-302-Photo-2-e1693258367890-630x390.jpg",
    description: "1970 Mustang Boss 302",
    likes: 315,
    comments: 25,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang II",
    link: "https://barnfinds.com/wp-content/uploads/2021/10/PXL_20210724_150335100_2.jpg",
    description: "1976 Mustang II Ghia",
    likes: 182,
    comments: 10,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang King Cobra",
    link: "https://en.wheelz.me/wp-content/uploads/2024/04/Ford-Mustang-II-King-Cobra-1978-4.webp",
    description: "1978 Mustang King Cobra",
    likes: 228,
    comments: 16,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang SVO",
    link: "https://images.squarespace-cdn.com/content/v1/5a625406a9db094b68b99a98/1586081156579-ILMYNMB7FGC20HZG232J/1986-ford-mustang-svo-silver-metallic.jpg",
    description: "1986 Mustang SVO 2.3L Turbo",
    likes: 241,
    comments: 19,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Fox Body",
    link: "https://static1.topspeedimages.com/wordpress/wp-content/uploads/2023/12/1993-svt-mustang-cobra-r.jpg",
    description: "1990 Mustang Fox Body LX 5.0",
    likes: 334,
    comments: 28,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang SVT Cobra",
    link: "https://cdn.dealeraccelerate.com/planet/1/114/8299/1920x1440/2000-ford-mustang-svt-cobra-r.jpg",
    description: "1993 Mustang SVT Cobra",
    likes: 359,
    comments: 31,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Cobra R",
    link: "https://www.groupe-patrick-launay.fr/wp-content/uploads/2024/09/Pourquoi-cette-Ford-Mustang-SVT-Cobra-R-1995-merite-une.jpg",
    description: "1995 Mustang Cobra R",
    likes: 296,
    comments: 26,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Bullitt",
    link: "https://bringatrailer.com/wp-content/uploads/2020/09/2008_ford_mustang_bullitt_1602049249eb5790dd25612008-Ford-Mustang-Bullitt-132.jpg",
    description: "2008 Mustang Bullitt",
    likes: 432,
    comments: 38,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Saleen S281",
    link: "https://images.mecum.com/image/upload/c_fill,f_auto,g_center,q_auto,w_1600,h_899/v1710755773/auctions/HA24/1117250/272811.jpg?",
    description: "2005 Saleen S281 Mustang",
    likes: 254,
    comments: 20,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Roush Stage 3",
    link: "https://bringatrailer.com/wp-content/uploads/2024/02/2010_ford_mustang-gt-coupe_img_3880-65888.jpg",
    description: "2010 Roush Stage 3 Mustang",
    likes: 279,
    comments: 24,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Shelby GT500 Super Snake",
    link: "https://i.bstr.es/highmotor/2012/09/shelby-gt500-super-snake_05.jpg",
    description: "2014 Shelby GT500 Super Snake",
    likes: 515,
    comments: 46,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang GT",
    link: "https://images.classic.com/vehicles/31dfd790168aa005409c47019604aff2.jpeg?auto=format&fit=clip&w=600",
    description: "2018 Mustang GT",
    likes: 352,
    comments: 30,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Mach-E",
    link: "https://www.hdcarwallpapers.com/download/ford_mustang_mach_e_gt_performance_edition_nite_pony_package_2023_5k_4-3840x2160.jpg",
    description: "2023 Mustang Mach-E GT Performance",
    likes: 468,
    comments: 41,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang Dark Horse",
    link: "https://cdn.motor1.com/images/mgl/JOBkxE/s1/2024-ford-mustang-dark-horse-review.jpg",
    description: "2024 Mustang Dark Horse",
    likes: 624,
    comments: 54,
    liked: false,
    saved: false,
  },
  {
    title: "Mustang GTD",
    link: "https://cdn.hiconsumption.com/wp-content/uploads/2024/06/2025-Ford-Mustang-GTD-Performance-Pack-0-Hero.jpg",
    description: "2025 Mustang GTD",
    likes: 703,
    comments: 63,
    liked: false,
    saved: false,
  },
];

// ======= ESTADO DE LA APLICACION =======
let searchTerm = "";
let sortOrder = "desc"; // "desc" = más reciente primero
let layoutMode = "cols-3";
let profileDirty = false; // evita salir si hay cambios sin guardar en el perfil
let cardDirty = false; // evita salir si hay cambios sin guardar en la tarjeta
let editingIndex = null; // índice de la tarjeta que se está editando

// ======= FUNCIONES AUXILIARES =======
function extractYear(item) {
  if (item.year) return Number(item.year);
  const text = `${item.description || ""} ${item.title || ""}`;
  const m = text.match(/(19\d{2}|20\d{2})/);
  return m ? Number(m[0]) : 0;
}

// ======= RENDERIZADO DE TARJETAS =======
function renderCards() {
  const s = (searchTerm || "").toLowerCase();
  const filtered = data.filter((car) => {
    if (!s) return true;
    return (
      (car.title && car.title.toLowerCase().includes(s)) ||
      (car.description && car.description.toLowerCase().includes(s))
    );
  });

  filtered.sort((a, b) => {
    const ay = extractYear(a);
    const by = extractYear(b);
    return sortOrder === "desc" ? by - ay : ay - by;
  });

  container.className = `card_container ${layoutMode}`;
  container.innerHTML = "";

  filtered.forEach((personaje) => {
    if (!personaje.id) {
      personaje.id = `card-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }

    const card = card_template.content.cloneNode(true);
    const cardElement = card.querySelector(".card");
    cardElement.dataset.cardId = personaje.id;
    if (personaje.isNew) {
      cardElement.classList.add("is-new", "is-highlight");
      delete personaje.isNew;
      setTimeout(() => {
        cardElement.classList.remove("is-highlight");
      }, 1800);
    }
    const cardTitle = card.querySelector(".card_title");
    const cardImage = card.querySelector(".card_image");
    const cardDescription = card.querySelector(".card_description");
    const cardYear = card.querySelector(".card_year");
    const likeBtn = card.querySelector(".like_btn");
    const commentBtn = card.querySelector(".comment_btn");
    const saveBtn = card.querySelector(".save_btn");
    const deleteBtn = card.querySelector(".card_delete");

    const likeCountSpan = likeBtn.querySelector(".count");
    const commentCountSpan = commentBtn.querySelector(".count");

    cardTitle.textContent = personaje.title;
    cardImage.src = personaje.link;
    cardImage.alt = personaje.title;
    cardDescription.textContent = personaje.description;
    if (cardYear)
      cardYear.textContent = personaje.year || extractYear(personaje) || "";

    likeCountSpan.textContent = personaje.likes ?? 0;
    commentCountSpan.textContent = personaje.comments ?? 0;
    if (personaje.liked) likeBtn.classList.add("active");
    if (personaje.saved) saveBtn.classList.add("active");

    likeBtn.addEventListener("click", () => {
      personaje.liked = !personaje.liked;
      if (personaje.liked) {
        personaje.likes = (personaje.likes || 0) + 1;
        likeBtn.classList.add("active");
      } else {
        personaje.likes = Math.max(0, (personaje.likes || 1) - 1);
        likeBtn.classList.remove("active");
      }
      likeCountSpan.textContent = personaje.likes;
    });

    commentBtn.addEventListener("click", () => {
      console.log("comentarios clickeado para:", personaje.title);
    });

    saveBtn.addEventListener("click", () => {
      personaje.saved = !personaje.saved;
      if (personaje.saved) saveBtn.classList.add("active");
      else saveBtn.classList.remove("active");
    });

    deleteBtn.addEventListener("click", () => {
      const confirmed = window.confirm(
        "¿Estás seguro de que quieres eliminarlo?",
      );
      if (!confirmed) return;
      const idx = data.indexOf(personaje);
      if (idx >= 0) data.splice(idx, 1);
      showToast("Tarjeta eliminada");
      renderCards();
    });

    const editBtn = card.querySelector(".card_edit");
    if (editBtn) {
      editBtn.addEventListener("click", () => {
        const idx = data.indexOf(personaje);
        if (idx < 0) return;
        editingIndex = idx;

        if (cardTitleInput) cardTitleInput.value = personaje.title || "";
        if (cardDescriptionInput)
          cardDescriptionInput.value = personaje.description || "";
        if (cardImageInput) cardImageInput.value = personaje.link || "";
        if (cardYearInput) cardYearInput.value = personaje.year || "";

        if (previewCardTitle)
          previewCardTitle.textContent = personaje.title || "Titulo";
        if (previewCardDesc)
          previewCardDesc.textContent = personaje.description || "Descripcion";
        if (previewCardImage)
          previewCardImage.src = personaje.link || "./images/chasis.png";
        if (previewCardYear)
          previewCardYear.textContent = personaje.year || "Año";

        popupCard.classList.add("popup_open");
      });
    }

    container.append(card);
  });
}

// ======= CARGA INICIAL =======
renderCards();

// ======= BOTONES DE APERTURA Y CIERRE =======
userInfoEdit.addEventListener("click", () => {
  popup.classList.toggle("popup_open");
  console.log("ola");
});

cardInfoEdit.addEventListener("click", () => {
  editingIndex = null;
  if (cardTitleInput) cardTitleInput.value = "";
  if (cardDescriptionInput) cardDescriptionInput.value = "";
  if (cardImageInput) cardImageInput.value = "";
  if (cardYearInput) cardYearInput.value = "";
  if (previewCardTitle) previewCardTitle.textContent = "Titulo";
  if (previewCardDesc) previewCardDesc.textContent = "Descripcion";
  if (previewCardImage) previewCardImage.src = "./images/chasis.png";
  if (previewCardYear) previewCardYear.textContent = "Año";
  popupCard.classList.toggle("popup_open");
  console.log("ola");
});

popupClose.addEventListener("click", () => {
  popup.classList.toggle("popup_open");
  console.log("boton de cerrar usuario");
});

popupCloseCard.addEventListener("click", () => {
  popupCard.classList.toggle("popup_open");
  console.log("boton de cerrar tarjeta");
});

// ======= PREVIEW DEL PERFIL =======
if (formProfile) {
  if (profileNameInput)
    profileNameInput.addEventListener("input", (e) => {
      if (previewProfileName)
        previewProfileName.textContent = e.target.value || "Nombre";
      profileDirty = true;
    });
  if (profileDescriptionInput)
    profileDescriptionInput.addEventListener("input", (e) => {
      if (previewProfileDescription)
        previewProfileDescription.textContent = e.target.value || "Descripcion";
      profileDirty = true;
    });
  if (profileImageInput)
    profileImageInput.addEventListener("input", (e) => {
      if (previewProfileImage)
        previewProfileImage.src =
          e.target.value || "./images/profile_image.png";
      profileDirty = true;
    });

  formProfile.addEventListener("submit", (e) => {
    e.preventDefault();
    if (profileNameInput && userInfoName)
      userInfoName.textContent =
        profileNameInput.value || userInfoName.textContent;
    if (profileDescriptionInput && userInfoDescription)
      userInfoDescription.textContent =
        profileDescriptionInput.value || userInfoDescription.textContent;
    if (profileImageInput && document.querySelector(".top_image"))
      document.querySelector(".top_image").src =
        profileImageInput.value || document.querySelector(".top_image").src;
    popup.classList.toggle("popup_open");
    // saved -> clear dirty flag
    profileDirty = false;
    if (formButtonUser) {
      formButtonUser.classList.add("active");
      setTimeout(() => formButtonUser.classList.remove("active"), 500);
    }
  });
}

// ======= PREVIEW DE LA TARJETA =======
if (formChar) {
  if (cardTitleInput)
    cardTitleInput.addEventListener("input", (e) => {
      if (previewCardTitle)
        previewCardTitle.textContent = e.target.value || "Titulo";
      cardDirty = true;
    });
  if (cardDescriptionInput)
    cardDescriptionInput.addEventListener("input", (e) => {
      if (previewCardDesc)
        previewCardDesc.textContent = e.target.value || "Descripcion";
      cardDirty = true;
    });
  if (cardImageInput)
    cardImageInput.addEventListener("input", (e) => {
      if (previewCardImage)
        previewCardImage.src = e.target.value || "./images/chasis.png";
      cardDirty = true;
    });
  if (cardYearInput)
    cardYearInput.addEventListener("input", (e) => {
      if (previewCardYear)
        previewCardYear.textContent = e.target.value || "Año";
      cardDirty = true;
    });

  formChar.addEventListener("submit", (e) => {
    e.preventDefault();
    const newValues = {
      title: cardTitleInput?.value || "Sin titulo",
      link: cardImageInput?.value || "./images/chasis.png",
      description: cardDescriptionInput?.value || "",
      year: cardYearInput?.value ? Number(cardYearInput.value) : undefined,
    };
    const isNewCard =
      editingIndex === null || editingIndex < 0 || editingIndex >= data.length;

    if (
      editingIndex !== null &&
      editingIndex >= 0 &&
      editingIndex < data.length
    ) {
      const currentItem = data[editingIndex];
      if (!currentItem.id) {
        currentItem.id = `card-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      }
      pendingScrollId = currentItem.id;
      data[editingIndex] = { ...currentItem, ...newValues };
      showToast("Tarjeta actualizada");
    } else {
      newValues.id = `card-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      pendingScrollId = newValues.id;
      newValues.isNew = true;
      data.push(newValues);
      showToast("Tarjeta agregada");
    }

    renderCards();
    popupCard.classList.toggle("popup_open");

    const targetCard = container.querySelector(
      `.card[data-card-id="${pendingScrollId}"]`,
    );
    if (targetCard) {
      requestAnimationFrame(() => {
        targetCard.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    }

    if (formButtonCard) {
      formButtonCard.classList.add("active");
      setTimeout(() => formButtonCard.classList.remove("active"), 500);
    }
    cardDirty = false;
    editingIndex = null;
  });
}

// ======= BUSQUEDA =======
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderCards();
  });
}

// ======= LAYOUT =======
if (layoutSelect) {
  layoutSelect.addEventListener("change", (e) => {
    layoutMode = e.target.value || "cols-3";
    renderCards();
  });
}

// ======= ORDENAMIENTO =======
if (sortToggle) {
  // initialize active label based on current toggle state
  if (sortLabelOld && sortLabelNew) {
    if (sortToggle.checked) {
      sortLabelNew.classList.add("active");
      sortLabelOld.classList.remove("active");
    } else {
      sortLabelOld.classList.add("active");
      sortLabelNew.classList.remove("active");
    }
  }
  sortToggle.addEventListener("change", () => {
    sortOrder = sortToggle.checked ? "desc" : "asc";
    if (sortLabelOld && sortLabelNew) {
      if (sortToggle.checked) {
        sortLabelNew.classList.add("active");
        sortLabelOld.classList.remove("active");
      } else {
        sortLabelOld.classList.add("active");
        sortLabelNew.classList.remove("active");
      }
    }
    renderCards();
  });
}

// ======= AVISO AL SALIR CON CAMBIOS SIN GUARDAR =======
window.addEventListener("beforeunload", (e) => {
  if (profileDirty || cardDirty) {
    // Standard message is ignored by most browsers, but setting returnValue shows the prompt
    e.preventDefault();
    e.returnValue = "Tienes cambios sin guardar en los formularios.";
    return "Tienes cambios sin guardar en los formularios.";
  }
});

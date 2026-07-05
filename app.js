const data = window.LICENSE_NAVIGATOR_DATA;

const appShell = document.querySelector("#appShell");
const stateSelect = document.querySelector("#stateSelect");
const degreeSelect = document.querySelector("#degreeSelect");
const goalSelect = document.querySelector("#goalSelect");
const fromStateSelect = document.querySelector("#fromStateSelect");
const intentSelect = document.querySelector("#intentSelect");
const disciplineGroup = document.querySelector("#disciplineGroup");
const currentStateGroup = document.querySelector("#currentStateGroup");
const intentGroup = document.querySelector("#intentGroup");
const targetStateGroup = document.querySelector("#targetStateGroup");
const targetStateLabel = document.querySelector("#targetStateLabel");
const questionFlow = document.querySelector("#questionFlow");
const questionActions = document.querySelector("#questionActions");
const sidebarResult = document.querySelector("#sidebarResult");
const sidebarStatusSelect = document.querySelector("#sidebarStatusSelect");
const sidebarActionSelect = document.querySelector("#sidebarActionSelect");
const sidebarDegreeSelect = document.querySelector("#sidebarDegreeSelect");
const sidebarFromStateSelect = document.querySelector("#sidebarFromStateSelect");
const sidebarStateSelect = document.querySelector("#sidebarStateSelect");
const sidebarCurrentRow = document.querySelector("#sidebarCurrentRow");
const sidebarTargetRow = document.querySelector("#sidebarTargetRow");
const sidebarProgressText = document.querySelector("#sidebarProgressText");
const sidebarProgressBar = document.querySelector("#sidebarProgressBar");
const sidebarNextStep = document.querySelector("#sidebarNextStep");
const resultTitle = document.querySelector("#resultTitle");
const resultContext = document.querySelector("#resultContext");
const stepsList = document.querySelector("#stepsList");
const resetButton = document.querySelector("#resetButton");
const startButton = document.querySelector("#startButton");
const authEmailInput = document.querySelector("#authEmailInput");
const authPasswordInput = document.querySelector("#authPasswordInput");
const authSignInButton = document.querySelector("#authSignInButton");
const authSignOutButton = document.querySelector("#authSignOutButton");
const authCurrentUser = document.querySelector("#authCurrentUser");
const authForm = document.querySelector("#authForm");
const authGate = document.querySelector("#authGate");
const authGateTitle = document.querySelector("#authGateTitle");
const authGateCopy = document.querySelector("#authGateCopy");
const authGateEmailInput = document.querySelector("#authGateEmailInput");
const authGatePasswordInput = document.querySelector("#authGatePasswordInput");
const authGateFirstNameInput = document.querySelector("#authGateFirstNameInput");
const authGateLastNameInput = document.querySelector("#authGateLastNameInput");
const authGateCreateEmailInput = document.querySelector("#authGateCreateEmailInput");
const authGateCreatePasswordInput = document.querySelector("#authGateCreatePasswordInput");
const authGateButton = document.querySelector("#authGateButton");
const authCreateButton = document.querySelector("#authCreateButton");
const authForgotButton = document.querySelector("#authForgotButton");
const authResetEmailInput = document.querySelector("#authResetEmailInput");
const authResetButton = document.querySelector("#authResetButton");
const authModeToggle = document.querySelector("#authModeToggle");
const signInForm = document.querySelector(".sign-in-form");
const createAccountPanel = document.querySelector(".create-account-panel");
const resetPasswordPanel = document.querySelector(".reset-password-panel");
const authGateMessage = document.querySelector("#authGateMessage");
const uploadDbName = "license-navigator-uploads";
const uploadStoreName = "files";

const readableGoalNames = {
  "get-provisional": "Get a provisional license",
  "maintain-provisional": "Maintain a provisional license",
  "full-license": "Get a full license",
  "maintain-full": "Maintain a full license",
  "transfer-provisional": "Transfer a provisional license",
  "transfer-full": "Transfer a full license"
};

const statusLabels = {
  none: "No License",
  provisional: "Provisional License",
  full: "Full License"
};

const actionLabels = {
  first: "Get First License",
  advance: "Get My Full License",
  maintain: "Maintain My License",
  transfer: "Transfer My License"
};

function fillSelect(select, items) {
  const label = select.dataset.placeholder || "Choose one";
  select.innerHTML = [
    `<option value="">${label}</option>`,
    ...items.map((item) => `<option value="${item.id}">${item.name}</option>`)
  ].join("");
}

function fillSelectWithoutPlaceholder(select, items) {
  select.innerHTML = items.map((item) => `<option value="${item.id}">${item.name}</option>`).join("");
}

function currentStatus() {
  return document.querySelector("input[name='licenseStatus']:checked")?.value || "";
}

function currentGoal() {
  return data.goals.find((goal) => goal.id === goalSelect.value);
}

function currentPathway() {
  return data.pathways[`${stateSelect.value}.${degreeSelect.value}.${goalSelect.value}`];
}

function activeProfileId() {
  return localStorage.getItem("license-navigator:active-profile") || "guest";
}

function profileKey() {
  return `license-navigator:${activeProfileId()}`;
}

function answersKey(profileId = activeProfileId()) {
  return `license-navigator:${profileId}:answers`;
}

function checkedKey() {
  return `${profileKey()}:${stateSelect.value}:${degreeSelect.value}:${goalSelect.value}:${fromStateSelect.value}`;
}

function notesKey(index) {
  return `${checkedKey()}:notes:${index}`;
}

function programKey(index) {
  return `${checkedKey()}:program:${index}`;
}

function degreeCompletedKey(index) {
  return `${checkedKey()}:degree-completed:${index}`;
}

function componentChecklistKey(index) {
  return `${checkedKey()}:components:${index}`;
}

function componentUploadKey(index, itemIndex) {
  return `${checkedKey()}:upload:${index}:${itemIndex}`;
}

function componentDownloadKey(index, itemIndex) {
  return `${checkedKey()}:download:${index}:${itemIndex}`;
}

function addressKey(index, itemIndex) {
  return `${checkedKey()}:address:${index}:${itemIndex}`;
}

function temporaryApprovalKey(index, itemIndex = "step") {
  return `${checkedKey()}:temporary-approval:${index}:${itemIndex}`;
}

function endorserKey(index, itemIndex = "step") {
  return `${checkedKey()}:endorser:${index}:${itemIndex}`;
}

function legacyLinkVisitedKey(index) {
  return `${checkedKey()}:link-visited:${index}`;
}

function linkVisitedKey(index, linkIndex = 0) {
  return `${checkedKey()}:link-visited:${index}:${linkIndex}`;
}

function escapeAttribute(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeRegExp(value) {
  return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function firstAnchorMarkup(value) {
  return String(value || "").match(/<a\b[^>]*>[\s\S]*?<\/a>/i)?.[0] || "";
}

function stripHtml(value) {
  const container = document.createElement("div");
  container.innerHTML = String(value || "");
  return container.textContent || "";
}

function renderUploadStepTitle(step) {
  if (!isComponentChecklistStep(step)) return step.title;

  const linkedUpload = step.components.find((component) => component?.upload && firstAnchorMarkup(component.label));
  if (!linkedUpload) return step.title;

  const anchor = firstAnchorMarkup(linkedUpload.label);
  const anchorText = stripHtml(anchor).trim();
  if (!anchorText) return step.title;

  return step.title.replace(new RegExp(escapeRegExp(anchorText), "i"), anchor);
}

function renderComponentLabel(component) {
  const label = typeof component === "string" ? component : component.label;
  if (!component?.upload) return label;

  return String(label || "").replace(/<a\b[^>]*>([\s\S]*?)<\/a>/gi, "$1");
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", () => reject(reader.error));
    reader.readAsDataURL(file);
  });
}

function openUploadDb() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("File storage is unavailable."));
      return;
    }

    const request = window.indexedDB.open(uploadDbName, 1);
    request.addEventListener("upgradeneeded", () => {
      request.result.createObjectStore(uploadStoreName);
    });
    request.addEventListener("success", () => resolve(request.result));
    request.addEventListener("error", () => reject(request.error));
  });
}

async function writeUploadedFile(key, file) {
  const db = await openUploadDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(uploadStoreName, "readwrite");
    transaction.objectStore(uploadStoreName).put(file, key);
    transaction.addEventListener("complete", () => {
      db.close();
      resolve();
    });
    transaction.addEventListener("error", () => {
      db.close();
      reject(transaction.error);
    });
  });
}

async function readUploadedFile(key) {
  const db = await openUploadDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(uploadStoreName, "readonly");
    const request = transaction.objectStore(uploadStoreName).get(key);
    request.addEventListener("success", () => resolve(request.result || null));
    transaction.addEventListener("complete", () => db.close());
    transaction.addEventListener("error", () => {
      db.close();
      reject(transaction.error);
    });
  });
}

async function deleteUploadedFile(key) {
  const db = await openUploadDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(uploadStoreName, "readwrite");
    transaction.objectStore(uploadStoreName).delete(key);
    transaction.addEventListener("complete", () => {
      db.close();
      resolve();
    });
    transaction.addEventListener("error", () => {
      db.close();
      reject(transaction.error);
    });
  });
}

function normalizeProfileId(email) {
  return email.trim().toLowerCase().replace(/[^a-z0-9@._+-]/g, "");
}

async function hashPassword(password) {
  if (!globalThis.crypto?.subtle) {
    let hash = 0;
    for (let index = 0; index < password.length; index += 1) {
      hash = (hash << 5) - hash + password.charCodeAt(index);
      hash |= 0;
    }
    return `local-${Math.abs(hash).toString(16)}`;
  }

  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function getProfiles() {
  try {
    return JSON.parse(localStorage.getItem("license-navigator:profiles")) || {};
  } catch {
    return {};
  }
}

function setProfiles(profiles) {
  localStorage.setItem("license-navigator:profiles", JSON.stringify(profiles));
}

function currentProfile() {
  const profiles = getProfiles();
  return profiles[activeProfileId()] || null;
}

function getSavedAnswers(profileId = activeProfileId()) {
  try {
    return JSON.parse(localStorage.getItem(answersKey(profileId))) || null;
  } catch {
    return null;
  }
}

function saveCurrentAnswers() {
  if (!currentProfile()) return;

  localStorage.setItem(answersKey(), JSON.stringify({
    status: currentStatus(),
    intent: intentSelect.value,
    degree: degreeSelect.value,
    fromState: fromStateSelect.value,
    targetState: stateSelect.value,
    hasStarted: !appShell.classList.contains("home-mode"),
    updatedAt: new Date().toISOString()
  }));
}

function setStatusFromSaved(status) {
  document.querySelectorAll("input[name='licenseStatus']").forEach((radio) => {
    radio.checked = radio.value === status;
  });
}

function resetQuestionnaire() {
  setStatusFromSaved("");
  intentSelect.value = "";
  degreeSelect.value = "";
  fromStateSelect.value = "";
  stateSelect.value = "";
  goalSelect.value = "";
}

function restoreSavedAnswers(profileId = activeProfileId()) {
  const saved = getSavedAnswers(profileId);

  resetQuestionnaire();
  if (!saved) {
    appShell.classList.add("home-mode");
    return;
  }

  setStatusFromSaved(saved.status || "");
  degreeSelect.value = saved.degree || "";
  fromStateSelect.value = saved.fromState || "";
  syncIntentOptions();
  intentSelect.value = saved.intent || intentSelect.value;
  stateSelect.value = saved.targetState || "";
  appShell.classList.toggle("home-mode", !saved.hasStarted);
}

function renderAuth() {
  const profile = currentProfile();
  appShell.classList.toggle("signed-in", Boolean(profile));
  appShell.classList.toggle("signed-out", !profile);

  if (profile) {
    authCurrentUser.textContent = `Signed in as ${profile.name || profile.email}`;
    authForm.hidden = true;
    authSignOutButton.hidden = false;
    authGateMessage.textContent = "";
    return;
  }

  authCurrentUser.textContent = "Sign in to save progress on this device.";
  authForm.hidden = false;
  authSignOutButton.hidden = true;
}

function setAuthMode(mode) {
  const isCreateMode = mode === "create";
  const isResetMode = mode === "reset";
  authGate.classList.toggle("create-mode", isCreateMode);
  authGate.classList.toggle("reset-mode", isResetMode);
  signInForm.hidden = isCreateMode || isResetMode;
  createAccountPanel.hidden = !isCreateMode;
  resetPasswordPanel.hidden = !isResetMode;
  authForgotButton.hidden = isCreateMode || isResetMode;
  authGateTitle.textContent = isCreateMode ? "Create An Account" : isResetMode ? "Reset Password" : "Sign in";
  authGateCopy.textContent = isCreateMode
    ? "Create an account to save your pathway answers and checklist progress on this device."
    : isResetMode
      ? "Enter your account email and we will send a link to reset your password."
      : "Enter your email to load your saved pathway answers and checklist progress on this device.";
  authModeToggle.textContent = isCreateMode
    ? "Already Have An Account? Sign In Here"
    : isResetMode
      ? "New Here? Create An Account!"
      : "New Here? Create An Account!";
  authGateMessage.textContent = "";

  if (isCreateMode && authGateEmailInput.value && !authGateCreateEmailInput.value) {
    authGateCreateEmailInput.value = authGateEmailInput.value;
  }

  if (isResetMode && authGateEmailInput.value && !authResetEmailInput.value) {
    authResetEmailInput.value = authGateEmailInput.value;
  }

  if (!isCreateMode && authGateCreateEmailInput.value && !authGateEmailInput.value) {
    authGateEmailInput.value = authGateCreateEmailInput.value;
  }
}

function getCheckedSteps() {
  try {
    return JSON.parse(localStorage.getItem(checkedKey())) || [];
  } catch {
    return [];
  }
}

function setCheckedSteps(checkedSteps) {
  localStorage.setItem(checkedKey(), JSON.stringify(checkedSteps));
}

function isProgramLookupStep(step) {
  return /graduate/i.test(step.title) && /program|degree/i.test(step.title);
}

function isComponentChecklistStep(step) {
  return Array.isArray(step.components) && step.components.length > 0;
}

function getComponentChecks(index) {
  try {
    return JSON.parse(localStorage.getItem(componentChecklistKey(index))) || [];
  } catch {
    return [];
  }
}

function setComponentChecks(index, checkedItems) {
  localStorage.setItem(componentChecklistKey(index), JSON.stringify(checkedItems));
}

function getStoredUpload(index, itemIndex) {
  try {
    return JSON.parse(localStorage.getItem(componentUploadKey(index, itemIndex))) || null;
  } catch {
    return null;
  }
}

async function setStoredUpload(index, itemIndex, file) {
  const key = componentUploadKey(index, itemIndex);
  try {
    await writeUploadedFile(key, file);
    localStorage.setItem(key, JSON.stringify({
      name: file.name,
      type: file.type,
      size: file.size,
      storageKey: key
    }));
  } catch {
    const dataUrl = await fileToDataUrl(file);
    localStorage.setItem(key, JSON.stringify({
      name: file.name,
      type: file.type,
      size: file.size,
      dataUrl
    }));
  }
}

function removeStoredUpload(index, itemIndex) {
  const key = componentUploadKey(index, itemIndex);
  localStorage.removeItem(key);
  localStorage.removeItem(componentDownloadKey(index, itemIndex));
  deleteUploadedFile(key).catch(() => {});
}

async function downloadStoredUpload(upload) {
  if (!upload) return;
  if (upload.storageKey) {
    const file = await readUploadedFile(upload.storageKey);
    if (file) {
      const url = URL.createObjectURL(file);
      const downloadLink = document.createElement("a");
      downloadLink.href = url;
      downloadLink.download = upload.name || file.name || "uploaded-document";
      downloadLink.style.display = "none";
      document.body.append(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }
  }

  if (!upload.dataUrl) return;
  const downloadLink = document.createElement("a");
  downloadLink.href = upload.dataUrl;
  downloadLink.download = upload.name || "uploaded-document";
  downloadLink.style.display = "none";
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
}

function componentChecklistComplete(step, index) {
  if (!isComponentChecklistStep(step)) return false;
  const checkedItems = new Set(getComponentChecks(index));
  return step.components.every((component, itemIndex) => {
    if (component?.type === "temporaryApproval") {
      return temporaryApprovalComplete(index, itemIndex);
    }
    if (component?.type === "address") {
      return addressComplete(index, itemIndex);
    }
    if (component?.type === "endorser") {
      return endorserComplete(index, itemIndex);
    }
    if (component?.upload) {
      return Boolean(getStoredUpload(index, itemIndex));
    }
    return checkedItems.has(itemIndex);
  });
}

function uploadedComponentsDownloaded(pathway) {
  const uploadedItems = pathway.steps.flatMap((step, stepIndex) => (
    isComponentChecklistStep(step)
      ? step.components.map((component, itemIndex) => ({ component, stepIndex, itemIndex }))
      : []
  )).filter(({ component, stepIndex, itemIndex }) => (
    component?.upload && getStoredUpload(stepIndex, itemIndex)
  ));

  return uploadedItems.length > 0
    && uploadedItems.every(({ stepIndex, itemIndex }) => localStorage.getItem(componentDownloadKey(stepIndex, itemIndex)) === "true");
}

function getAddress(index, itemIndex) {
  try {
    return JSON.parse(localStorage.getItem(addressKey(index, itemIndex))) || {};
  } catch {
    return {};
  }
}

function setAddress(index, itemIndex, value) {
  localStorage.setItem(addressKey(index, itemIndex), JSON.stringify(value));
}

const stateOptions = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "DC",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

function validAddressField(address, field) {
  const value = (address[field] || "").trim();
  const letters = /[A-Za-z]/;
  const baseField = field.startsWith("additional") && field !== "additionalBusinessAddress"
    ? field.replace(/^additional/, "").replace(/^[A-Z]/, (letter) => letter.toLowerCase())
    : field;

  if (baseField === "street1") return /^\d+\s+.{3,}/.test(value) && letters.test(value);
  if (baseField === "city") return /^[A-Za-z][A-Za-z .'-]{1,}$/.test(value);
  if (baseField === "state") return stateOptions.includes(value);
  if (baseField === "zip") return /^\d{5}(-\d{4})?$/.test(value);
  if (baseField === "country") return value === "United States";
  if (baseField === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (baseField === "phone") {
    const digits = value.replace(/\D/g, "");
    return digits.length === 10 || (digits.length === 11 && digits.startsWith("1"));
  }
  if (field === "additionalBusinessAddress") return value === "yes" || value === "no";
  return true;
}

function addressFieldClass(address, field) {
  const value = (address[field] || "").trim();
  return value && !validAddressField(address, field) ? " is-invalid" : "";
}

function addressFieldMessage(address, field, message) {
  const value = (address[field] || "").trim();
  if (!value || validAddressField(address, field)) return "";
  return `<span class="field-error">${message}</span>`;
}

function addressComplete(index, itemIndex) {
  const address = getAddress(index, itemIndex);
  const requiredFields = ["street1", "city", "state", "zip", "country", "email", "phone", "additionalBusinessAddress"];
  const additionalFields = ["additionalStreet1", "additionalCity", "additionalState", "additionalZip", "additionalCountry", "additionalEmail", "additionalPhone"];
  return requiredFields.every((field) => validAddressField(address, field))
    && (address.additionalBusinessAddress !== "yes" || additionalFields.every((field) => validAddressField(address, field)));
}

function getTemporaryApproval(index, itemIndex = "step") {
  try {
    return JSON.parse(localStorage.getItem(temporaryApprovalKey(index, itemIndex))) || {};
  } catch {
    return {};
  }
}

function setTemporaryApproval(index, itemIndex, value) {
  localStorage.setItem(temporaryApprovalKey(index, itemIndex), JSON.stringify(value));
}

function temporaryApprovalComplete(index, itemIndex = "step") {
  const approval = getTemporaryApproval(index, itemIndex);
  if (approval.choice === "no") return true;
  if (approval.choice !== "yes") return false;
  return ["supervisorFirstName", "supervisorLastName", "supervisorEmail"].every((field) => (approval[field] || "").trim());
}

function getEndorser(index, itemIndex = "step") {
  try {
    return JSON.parse(localStorage.getItem(endorserKey(index, itemIndex))) || {};
  } catch {
    return {};
  }
}

function setEndorser(index, itemIndex, value) {
  localStorage.setItem(endorserKey(index, itemIndex), JSON.stringify(value));
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((value || "").trim());
}

function endorserComplete(index, itemIndex = "step") {
  const endorser = getEndorser(index, itemIndex);
  return Boolean((endorser.name || "").trim()) && validEmail(endorser.email);
}

function accreditedProgramsForCurrentDegree() {
  return (data.accreditedPrograms || []).filter((program) => program.degree === degreeSelect.value);
}

function programOptionLabel(program) {
  return [program.school, program.program, program.location, program.accreditor].filter(Boolean).join(" - ");
}

function matchingAccreditedProgram(value) {
  const normalizedValue = value.trim().toLowerCase();
  if (!normalizedValue) return null;
  return accreditedProgramsForCurrentDegree().find((program) => programOptionLabel(program).toLowerCase() === normalizedValue) || null;
}

function selectedProgramIsAccredited(index) {
  return Boolean(matchingAccreditedProgram(localStorage.getItem(programKey(index)) || ""));
}

function stepLinks(step) {
  if (Array.isArray(step.links)) return step.links;
  if (step.link) return [{ href: step.link, label: step.linkLabel || "Open application portal" }];
  return [];
}

function linkHasBeenOpened(index, linkCount = 1) {
  if (linkCount === 1) {
    return localStorage.getItem(linkVisitedKey(index, 0)) === "true"
      || localStorage.getItem(legacyLinkVisitedKey(index)) === "true";
  }
  return Array.from({ length: linkCount }, (_, linkIndex) => (
    localStorage.getItem(linkVisitedKey(index, linkIndex)) === "true"
  )).every(Boolean);
}

function stepIsComplete(pathway, step, index, checkedSteps = getCheckedSteps()) {
  if (isProgramLookupStep(step)) {
    return selectedProgramIsAccredited(index) && localStorage.getItem(degreeCompletedKey(index)) === "true";
  }

  if (step.showUploadedComponents) {
    return uploadedComponentsDownloaded(pathway);
  }

  const links = stepLinks(step);
  if (links.length > 0) {
    return linkHasBeenOpened(index, links.length);
  }

  if (isComponentChecklistStep(step)) {
    return componentChecklistComplete(step, index);
  }

  return checkedSteps.includes(index);
}

function renderProgramLookup(index) {
  const programs = accreditedProgramsForCurrentDegree();
  const savedValue = localStorage.getItem(programKey(index)) || "";
  const hasAccreditedMatch = selectedProgramIsAccredited(index);
  if (!hasAccreditedMatch) {
    localStorage.removeItem(degreeCompletedKey(index));
  }
  const isCompleted = hasAccreditedMatch && localStorage.getItem(degreeCompletedKey(index)) === "true";
  const listId = `programSuggestions-${index}`;
  const options = programs
    .map((program) => `<option value="${programOptionLabel(program)}"></option>`)
    .join("");

  return `
    <div class="program-lookup">
      <label for="programLookup-${index}">Check your school or program</label>
      <input id="programLookup-${index}" data-program-input data-step-index="${index}" list="${listId}" value="${savedValue}" placeholder="Start typing a school or program name" autocomplete="off" />
      <datalist id="${listId}">${options}</datalist>
      <p class="program-match" data-program-result="${index}"></p>
      <label class="degree-complete" data-degree-completed-wrapper="${index}" ${hasAccreditedMatch ? "" : "hidden"}>
        <input type="checkbox" data-degree-completed data-step-index="${index}" ${isCompleted ? "checked" : ""} />
        <span>Completed degree</span>
      </label>
    </div>
  `;
}

function renderStepLinks(links, index) {
  const linkMarkup = links
    .map((link, linkIndex) => `
      <a class="step-link" href="${escapeAttribute(link.href)}" target="_blank" rel="noopener noreferrer" data-step-link="${index}" data-step-link-index="${linkIndex}">${escapeHtml(link.label || "Open application portal")}</a>
      ${link.detailAfter ? `<p>${link.detailAfter}</p>` : ""}
    `)
    .join("");

  return `
    <div class="step-link-actions">
      ${linkMarkup}
    </div>
  `;
}

function renderComponentChecklist(step, index) {
  const checkedItems = new Set(getComponentChecks(index));
  return `
    <div class="component-checklist">
      ${step.components.map((component, itemIndex) => {
        const label = renderComponentLabel(component);
        const context = Array.isArray(component.context) ? component.context : [];
        const upload = component?.upload ? getStoredUpload(index, itemIndex) : null;
        const componentComplete = component?.upload
          ? Boolean(upload)
          : component?.type === "address"
            ? addressComplete(index, itemIndex)
            : checkedItems.has(itemIndex);
        const checkboxAttributes = component?.upload || component?.type === "address"
          ? `disabled aria-label="${componentComplete ? "Complete" : "Complete the fields for this item"}"`
          : `data-component-check data-step-index="${index}" data-component-index="${itemIndex}"`;
        const componentCheckMarkup = component?.upload || component?.type === "address"
          ? ""
          : `
            <label class="component-check">
              <input type="checkbox" ${checkboxAttributes} ${componentComplete ? "checked" : ""} />
              <span>${label}</span>
            </label>
          `;
        if (component?.type === "temporaryApproval") {
          return `
            <div class="component-item">
              <p class="component-question">${label}</p>
              ${renderTemporaryApproval(index, itemIndex)}
            </div>
          `;
        }
        if (component?.type === "endorser") {
          return `
            <div class="component-item">
              <p class="component-question">${label}</p>
              ${renderEndorserFields(index, itemIndex)}
            </div>
          `;
        }

        return `
          <div class="component-item">
            ${componentCheckMarkup}
            ${context.length ? `
              <div class="component-context">
                ${context.map((item) => `<span>${item}</span>`).join("")}
              </div>
            ` : ""}
            ${component?.upload ? `
              <div class="component-upload">
                <label>
                  <input type="file" data-component-upload data-step-index="${index}" data-component-index="${itemIndex}" />
                </label>
                ${upload ? `
                  <div class="uploaded-file">
                    <button type="button" data-upload-download data-step-index="${index}" data-component-index="${itemIndex}">${upload.name}</button>
                    <button type="button" class="text-action" data-upload-remove data-step-index="${index}" data-component-index="${itemIndex}">Remove</button>
                  </div>
                ` : ""}
              </div>
            ` : ""}
            ${component?.type === "address" ? renderAddressFields(index, itemIndex) : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderEndorserFields(index, itemIndex = "step") {
  const endorser = getEndorser(index, itemIndex);
  const emailInvalid = (endorser.email || "").trim() && !validEmail(endorser.email);

  return `
    <div class="endorser-fields">
      <label>
        <span>Name</span>
        <input type="text" autocomplete="name" data-endorser-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="name" value="${escapeAttribute(endorser.name)}" />
      </label>
      <label>
        <span>Email Address</span>
        <input class="${emailInvalid ? "is-invalid" : ""}" type="email" autocomplete="email" data-endorser-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="email" value="${escapeAttribute(endorser.email)}" />
        ${emailInvalid ? `<span class="field-error">Enter a valid email address.</span>` : ""}
      </label>
    </div>
  `;
}

function renderAddressFieldGroup(index, itemIndex, address, { title = "Business Address", prefix = "", includeAdditionalToggle = false } = {}) {
  const fieldName = (field) => prefix ? `${prefix}${field.charAt(0).toUpperCase()}${field.slice(1)}` : field;
  const stateSelectOptions = stateOptions
    .map((state) => `<option value="${state}" ${address[fieldName("state")] === state ? "selected" : ""}>${state}</option>`)
    .join("");

  return `
    <div class="address-fields">
      <div class="address-section-title">${title}</div>
      <label>
        <span><span class="required-marker">*</span> Street 1</span>
        <input class="${addressFieldClass(address, fieldName("street1"))}" type="text" autocomplete="street-address" data-address-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="${fieldName("street1")}" value="${escapeAttribute(address[fieldName("street1")])}" />
        ${addressFieldMessage(address, fieldName("street1"), "Enter a street number and street name.")}
      </label>
      <label>
        <span>Street 2</span>
        <input type="text" autocomplete="address-line2" data-address-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="${fieldName("street2")}" value="${escapeAttribute(address[fieldName("street2")])}" />
      </label>
      <label>
        <span><span class="required-marker">*</span> City</span>
        <input class="${addressFieldClass(address, fieldName("city"))}" type="text" autocomplete="address-level2" data-address-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="${fieldName("city")}" value="${escapeAttribute(address[fieldName("city")])}" />
        ${addressFieldMessage(address, fieldName("city"), "Enter a valid city name.")}
      </label>
      <label>
        <span><span class="required-marker">*</span> State</span>
        <select class="${addressFieldClass(address, fieldName("state"))}" autocomplete="address-level1" data-address-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="${fieldName("state")}">
          <option value="">Select a state</option>
          ${stateSelectOptions}
        </select>
        ${addressFieldMessage(address, fieldName("state"), "Select a state.")}
      </label>
      <label>
        <span><span class="required-marker">*</span> Business Zip Code</span>
        <input class="${addressFieldClass(address, fieldName("zip"))}" type="text" inputmode="numeric" autocomplete="postal-code" data-address-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="${fieldName("zip")}" value="${escapeAttribute(address[fieldName("zip")])}" />
        ${addressFieldMessage(address, fieldName("zip"), "Use a 5-digit ZIP code.")}
      </label>
      <label>
        <span><span class="required-marker">*</span> Country</span>
        <select class="${addressFieldClass(address, fieldName("country"))}" autocomplete="country-name" data-address-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="${fieldName("country")}">
          <option value="">Select a country</option>
          <option value="United States" ${address[fieldName("country")] === "United States" ? "selected" : ""}>United States</option>
        </select>
        ${addressFieldMessage(address, fieldName("country"), "Select United States.")}
      </label>
      <label>
        <span><span class="required-marker">*</span> Business Email Address</span>
        <input class="${addressFieldClass(address, fieldName("email"))}" type="email" autocomplete="email" data-address-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="${fieldName("email")}" value="${escapeAttribute(address[fieldName("email")])}" />
        ${addressFieldMessage(address, fieldName("email"), "Enter a valid email address.")}
      </label>
      <label>
        <span><span class="required-marker">*</span> Business Phone Number</span>
        <input class="${addressFieldClass(address, fieldName("phone"))}" type="tel" inputmode="tel" autocomplete="tel" data-address-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="${fieldName("phone")}" value="${escapeAttribute(address[fieldName("phone")])}" />
        ${addressFieldMessage(address, fieldName("phone"), "Enter a 10-digit phone number.")}
      </label>
      ${includeAdditionalToggle ? `<label>
        <span><span class="required-marker">*</span> Do you have an additional business address?</span>
        <select data-address-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="additionalBusinessAddress">
          <option value="">Select one</option>
          <option value="yes" ${address.additionalBusinessAddress === "yes" ? "selected" : ""}>Yes</option>
          <option value="no" ${address.additionalBusinessAddress === "no" ? "selected" : ""}>No</option>
        </select>
      </label>` : ""}
    </div>
  `;
}

function renderAddressFields(index, itemIndex) {
  const address = getAddress(index, itemIndex);
  return `
    ${renderAddressFieldGroup(index, itemIndex, address, { includeAdditionalToggle: true })}
    ${address.additionalBusinessAddress === "yes" ? renderAddressFieldGroup(index, itemIndex, address, {
      title: "Additional Business Address",
      prefix: "additional"
    }) : ""}
  `;
}

function renderTemporaryApproval(index, itemIndex = "step") {
  const approval = getTemporaryApproval(index, itemIndex);
  const supervisorVisible = approval.choice === "yes";

  return `
    <div class="temporary-approval">
      <div class="choice-grid" role="group" aria-label="Temporary approval to practice">
        <label class="choice-card ${approval.choice === "yes" ? "selected" : ""}">
          <input type="radio" name="temporaryApproval-${index}-${itemIndex}" data-temporary-choice data-step-index="${index}" data-component-index="${itemIndex}" value="yes" ${approval.choice === "yes" ? "checked" : ""} />
          <span>Yes</span>
        </label>
        <label class="choice-card ${approval.choice === "no" ? "selected" : ""}">
          <input type="radio" name="temporaryApproval-${index}-${itemIndex}" data-temporary-choice data-step-index="${index}" data-component-index="${itemIndex}" value="no" ${approval.choice === "no" ? "checked" : ""} />
          <span>No</span>
        </label>
      </div>
      <div class="supervisor-fields" ${supervisorVisible ? "" : "hidden"}>
        <label>
          <span>Supervisor First Name</span>
          <input type="text" data-temporary-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="supervisorFirstName" value="${escapeAttribute(approval.supervisorFirstName)}" />
        </label>
        <label>
          <span>Supervisor Last Name</span>
          <input type="text" data-temporary-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="supervisorLastName" value="${escapeAttribute(approval.supervisorLastName)}" />
        </label>
        <label>
          <span>Supervisor Email</span>
          <input type="email" data-temporary-field data-step-index="${index}" data-component-index="${itemIndex}" data-field="supervisorEmail" value="${escapeAttribute(approval.supervisorEmail)}" />
        </label>
      </div>
    </div>
  `;
}

function renderUploadedComponentsForApplication(pathway, index) {
  const sourceSteps = pathway.steps
    .map((step, stepIndex) => ({ step, stepIndex }))
    .filter(({ step }) => isComponentChecklistStep(step) && step.components.some((component) => (
      component?.upload ||
      component?.type === "address" ||
      component?.type === "temporaryApproval"
    )));

  if (!sourceSteps.length) return "";

  const items = sourceSteps.flatMap(({ step, stepIndex }) => step.components.flatMap((component, itemIndex) => {
    const upload = getStoredUpload(stepIndex, itemIndex);
    if (component?.upload && upload) {
      return [{
        type: "download",
        html: `
          <label class="download-summary-check">
            <input type="checkbox" disabled ${localStorage.getItem(componentDownloadKey(stepIndex, itemIndex)) === "true" ? "checked" : ""} />
            <button type="button" data-upload-download data-step-index="${stepIndex}" data-component-index="${itemIndex}">${component.uploadLabel || component.label}</button>
          </label>
        `
      }];
    }

    if (component?.type === "address" && addressComplete(stepIndex, itemIndex)) {
      const address = getAddress(stepIndex, itemIndex);
      const addressLine = [
        address.street1,
        address.street2,
        [address.city, address.state, address.zip].filter(Boolean).join(", ").replace(`, ${address.zip}`, ` ${address.zip}`),
        address.country
      ].filter(Boolean).join(", ");
      const contactLine = [
        address.email && `Email: ${address.email}`,
        address.phone && `Phone: ${address.phone}`
      ].filter(Boolean).join(" | ");
      const additionalAddressLine = address.additionalBusinessAddress === "yes"
        ? [
            address.additionalStreet1,
            address.additionalStreet2,
            [address.additionalCity, address.additionalState, address.additionalZip].filter(Boolean).join(", ").replace(`, ${address.additionalZip}`, ` ${address.additionalZip}`),
            address.additionalCountry
          ].filter(Boolean).join(", ")
        : "";
      const additionalContactLine = address.additionalBusinessAddress === "yes"
        ? [
            address.additionalEmail && `Email: ${address.additionalEmail}`,
            address.additionalPhone && `Phone: ${address.additionalPhone}`
          ].filter(Boolean).join(" | ")
        : "";
      return [
        { type: "summary", html: `<span class="component-summary-label">Business address:</span> ${escapeHtml(addressLine)}` },
        contactLine ? { type: "summary", html: `<span class="component-summary-label">Business contact:</span> ${escapeHtml(contactLine)}` } : null,
        additionalAddressLine ? { type: "summary", html: `<span class="component-summary-label">Additional business address:</span> ${escapeHtml(additionalAddressLine)}` } : null,
        additionalContactLine ? { type: "summary", html: `<span class="component-summary-label">Additional business contact:</span> ${escapeHtml(additionalContactLine)}` } : null
      ].filter(Boolean);
    }

    if (component?.type === "temporaryApproval") {
      const approval = getTemporaryApproval(stepIndex, itemIndex);
      if (approval.choice === "yes" && approval.supervisorFirstName && approval.supervisorLastName) {
        return [{
          type: "summary",
          html: `<span class="component-summary-label">Temporary approval supervisor:</span> ${escapeHtml(`${approval.supervisorFirstName} ${approval.supervisorLastName}`)}${approval.supervisorEmail ? ` (${escapeHtml(approval.supervisorEmail)})` : ""}`
        }];
      }
    }

    return [];
  }));

  return `
    <div class="uploaded-components-panel">
      ${items.length ? `
        <ul>
          ${items.map((item) => `
            <li class="${item.type === "download" ? "download-summary-item" : "summary-info-item"}">
              ${item.html}
            </li>
          `).join("")}
        </ul>
      ` : "<p>No files uploaded yet.</p>"}
    </div>
  `;
}

function updateProgramResult(input) {
  const result = stepsList.querySelector(`[data-program-result="${input.dataset.stepIndex}"]`);
  if (!result) return;

  const value = input.value.trim();
  const programs = accreditedProgramsForCurrentDegree();
  const match = matchingAccreditedProgram(value);
  const completedWrapper = stepsList.querySelector(`[data-degree-completed-wrapper="${input.dataset.stepIndex}"]`);
  const completedCheckbox = stepsList.querySelector(`[data-degree-completed][data-step-index="${input.dataset.stepIndex}"]`);

  if (completedWrapper) completedWrapper.hidden = !match;
  if (!match && completedCheckbox) completedCheckbox.checked = false;

  result.classList.remove("is-match", "is-warning", "is-empty");

  if (!programs.length) {
    result.textContent = "No accredited-program list is loaded yet. Add CACREP, CSWE, or COAMFTE data to enable validation.";
    result.classList.add("is-warning");
    return false;
  }

  if (!value) {
    result.textContent = "Type a school or program name to check it against the accredited-program list.";
    result.classList.add("is-empty");
    return false;
  }

  if (match) {
    result.textContent = `Matched: ${programOptionLabel(match)}`;
    result.classList.add("is-match");
    return true;
  }

  result.textContent = "No match in the accredited-program list. Confirm with the accreditor or board before relying on it.";
  result.classList.add("is-warning");
  return false;
}

function renderSteps(pathway) {
  const checkedSteps = getCheckedSteps();
  const stepComplete = (step, index) => stepIsComplete(pathway, step, index, checkedSteps);
  const firstIncompleteIndex = pathway.steps.findIndex((step, index) => !stepComplete(step, index));
  const visibleSteps = firstIncompleteIndex === -1
    ? pathway.steps
    : pathway.steps.slice(0, firstIncompleteIndex + 1);

  stepsList.innerHTML = visibleSteps
    .map((step, index) => {
      const hasTextDetail = step.detail && step.detail.trim() && step.detail.trim() !== step.title.trim();
      const hasProgramLookup = isProgramLookupStep(step);
      const hasComponentChecklist = isComponentChecklistStep(step);
      const hasUploadedComponents = Boolean(step.showUploadedComponents);
      const links = stepLinks(step);
      const checked = stepComplete(step, index);
      const hasGuidedCompletion = links.length > 0 || hasProgramLookup || hasComponentChecklist || hasUploadedComponents;
      const hasManualCompletion = !hasGuidedCompletion;
      const hasDetail = hasTextDetail || links.length > 0 || hasProgramLookup || hasComponentChecklist || hasUploadedComponents || hasManualCompletion;
      const expanded = hasDetail && index === firstIncompleteIndex;
      const detail = hasDetail
        ? `
            <div class="step-detail" ${expanded ? "" : "hidden"}>
              ${hasTextDetail ? `<p>${step.detail}</p>` : ""}
              ${links.length > 0 ? renderStepLinks(links, index) : ""}
              ${hasUploadedComponents ? renderUploadedComponentsForApplication(pathway, index) : ""}
              ${hasProgramLookup ? renderProgramLookup(index) : ""}
              ${hasComponentChecklist ? renderComponentChecklist(step, index) : ""}
              ${hasManualCompletion ? `
                <label class="step-complete-check step-complete-detail">
                  <input type="checkbox" data-step-manual-completed data-step-index="${index}" ${checked ? "checked" : ""} />
                  <span>Completed</span>
                </label>
              ` : ""}
            </div>
          `
        : "";
      const statusMarkup = `<span class="step-status-pill ${checked ? "is-complete" : ""}">${checked ? "Complete" : "In progress"}</span>`;

      return `
        <li class="step-item">
          <span class="step-number" aria-hidden="true"></span>
          <div class="step-main">
            <div class="step-row">
              <button class="step-toggle" type="button" aria-expanded="${expanded}" ${hasDetail ? "" : "disabled"}>
                <span>${renderUploadStepTitle(step)}</span>
                ${hasDetail ? `<span class="toggle-icon" aria-hidden="true">${expanded ? "-" : "+"}</span>` : ""}
              </button>
              ${statusMarkup}
            </div>
            ${detail}
          </div>
        </li>
      `;
    })
    .join("");

  stepsList.querySelectorAll("[data-program-input]").forEach(updateProgramResult);
}

function setVisibility(element, isVisible) {
  element.hidden = !isVisible;
  element.classList.toggle("is-hidden", !isVisible);
}

function actionOptionsForStatus(status, includePlaceholder = true) {
  let options = [];

  if (status === "none") {
    options = [["first", "Get First License"]];
  } else if (status === "full") {
    options = [
      ["transfer", "Transfer My License"],
      ["maintain", "Maintain My License"]
    ];
  } else {
    options = [
      ["transfer", "Transfer My License"],
      ["advance", "Get My Full License"],
      ["maintain", "Maintain My License"]
    ];
  }

  return includePlaceholder && status !== "none" ? [["", "Choose an action"], ...options] : options;
}

function fillActionSelect(select, status, includePlaceholder = true) {
  const currentValue = select.value;
  const options = actionOptionsForStatus(status, includePlaceholder);
  select.innerHTML = options.map(([value, label]) => `<option value="${value}">${label}</option>`).join("");
  select.value = options.some(([value]) => value === currentValue) ? currentValue : options[0][0];
  select.disabled = status === "none";
}

function renderQuestion(title, eyebrow, name, options, value) {
  const cards = options
    .map((option) => {
      const selected = option.id === value ? " is-selected" : "";
      return `
        <button class="answer-card${selected}" type="button" data-question="${name}" data-value="${option.id}" aria-pressed="${option.id === value}">
          <span class="answer-dot" aria-hidden="true"></span>
          <strong>${option.name}</strong>
        </button>
      `;
    })
    .join("");

  return `
    <section class="flow-question" aria-label="${title}">
      <p class="flow-eyebrow">${eyebrow}</p>
      <h3>${title}</h3>
      <div class="answer-grid">${cards}</div>
    </section>
  `;
}

function renderQuestionFlow() {
  const status = currentStatus();
  if (!status) {
    questionFlow.innerHTML = "";
    return;
  }

  const hasCurrentLicense = status !== "none";
  const actionOptions = actionOptionsForStatus(status, false).map(([id, name]) => ({ id, name }));
  const questions = [];

  questions.push(renderQuestion("What is your discipline?", "Discipline", "discipline", data.degrees, degreeSelect.value));

  if (degreeSelect.value && hasCurrentLicense) {
    questions.push(renderQuestion("Where are you licensed now?", "Current state", "current-state", data.states, fromStateSelect.value));
  }

  if (degreeSelect.value && hasCurrentLicense && fromStateSelect.value) {
    questions.push(renderQuestion("What do you want to do?", "Action", "intent", actionOptions, intentSelect.value));
  }

  if (degreeSelect.value && !hasCurrentLicense) {
    questions.push(renderQuestion("Where do you want your first license?", "Target state", "target-state", data.states, stateSelect.value));
  }

  if (degreeSelect.value && hasCurrentLicense && fromStateSelect.value && intentSelect.value === "transfer") {
    const targetStates = data.states.filter((state) => state.id !== fromStateSelect.value);
    questions.push(renderQuestion("Where do you want to transfer?", "Target state", "target-state", targetStates, stateSelect.value));
  }

  questionFlow.innerHTML = questions.join("");
}

function syncIntentOptions() {
  const status = currentStatus();
  if (!status) {
    intentSelect.innerHTML = `<option value="">Choose an action</option>`;
    intentSelect.value = "";
    return;
  }

  const currentValue = intentSelect.value;
  fillActionSelect(intentSelect, status);
  intentSelect.value = intentSelect.querySelector(`option[value="${currentValue}"]`) ? currentValue : intentSelect.value;
}

function isQuestionnaireComplete() {
  const status = currentStatus();
  if (!status) return false;

  const hasCurrentLicense = status !== "none";
  const isTransferIntent = hasCurrentLicense && intentSelect.value === "transfer";

  if (!intentSelect.value) return false;
  if (!degreeSelect.value) return false;
  if (!hasCurrentLicense) return Boolean(stateSelect.value);
  if (!intentSelect.value || !fromStateSelect.value) return false;
  if (isTransferIntent) return Boolean(stateSelect.value);
  return true;
}

function firstStateOtherThan(stateId) {
  return data.states.find((state) => state.id !== stateId)?.id || data.states[0].id;
}

function keepSidebarPathwayComplete() {
  const status = currentStatus();
  if (!status) return;

  if (!degreeSelect.value) {
    degreeSelect.value = sidebarDegreeSelect.value || data.degrees[0].id;
  }

  syncIntentOptions();

  if (status === "none") {
    intentSelect.value = "first";
    fromStateSelect.value = "";
    stateSelect.value = stateSelect.value || sidebarStateSelect.value || data.states[0].id;
    return;
  }

  fromStateSelect.value = fromStateSelect.value || sidebarFromStateSelect.value || stateSelect.value || data.states[0].id;
  intentSelect.value = intentSelect.value || actionOptionsForStatus(status, false)[0][0];

  if (intentSelect.value === "transfer") {
    if (!stateSelect.value || stateSelect.value === fromStateSelect.value) {
      stateSelect.value = firstStateOtherThan(fromStateSelect.value);
    }
    return;
  }

  stateSelect.value = fromStateSelect.value;
}

function renderSidebar(pathway, state, sourceState, isTransfer) {
  const status = currentStatus();
  const checkedSteps = getCheckedSteps();
  const totalSteps = pathway.steps.length;
  const degree = data.degrees.find((item) => item.id === degreeSelect.value);
  const degreeName = degree?.name || "the selected discipline";
  const completedIndexes = new Set(pathway.steps
    .map((step, index) => (stepIsComplete(pathway, step, index, checkedSteps) ? index : null))
    .filter((index) => index !== null));
  const nextStepIndex = pathway.steps.findIndex((step, index) => !completedIndexes.has(index));
  const completedSteps = completedIndexes.size;
  const nextStep = nextStepIndex === -1 ? null : pathway.steps[nextStepIndex];
  const progress = totalSteps === 0 ? 0 : Math.round((completedSteps / totalSteps) * 100);

  fillActionSelect(sidebarActionSelect, status, false);
  sidebarStatusSelect.value = status;
  sidebarActionSelect.value = intentSelect.value;
  sidebarDegreeSelect.value = degreeSelect.value;
  sidebarFromStateSelect.value = fromStateSelect.value;
  sidebarStateSelect.value = stateSelect.value;
  sidebarActionSelect.disabled = status === "none";
  setVisibility(sidebarCurrentRow, status !== "none");
  setVisibility(sidebarTargetRow, status === "none" || isTransfer);
  sidebarProgressText.textContent = `${completedSteps} of ${totalSteps}`;
  sidebarProgressBar.style.width = `${progress}%`;
  sidebarNextStep.textContent = nextStep
    ? `Next: ${nextStep.title}`
    : "All visible steps are checked.";
  sidebarResult.textContent = isTransfer
    ? `${readableGoalNames[goalSelect.value]} in ${degreeName} from ${sourceState.name} to ${state.name}`
    : `${readableGoalNames[goalSelect.value]} in ${degreeName} in ${state.name}`;
}

function deriveGoal() {
  const status = currentStatus();
  syncIntentOptions();

  if (!status) {
    setVisibility(disciplineGroup, false);
    setVisibility(currentStateGroup, false);
    setVisibility(intentGroup, false);
    setVisibility(targetStateGroup, false);
    setVisibility(questionActions, false);
    renderQuestionFlow();
    return "";
  }

  const isTransferIntent = status !== "none" && intentSelect.value === "transfer";
  const wantsMaintenance = intentSelect.value === "maintain";
  const hasCurrentLicense = status !== "none";
  const hasIntent = Boolean(intentSelect.value);
  const hasDegree = Boolean(degreeSelect.value);
  const hasCurrentState = Boolean(fromStateSelect.value);

  setVisibility(disciplineGroup, true);
  setVisibility(currentStateGroup, hasCurrentLicense && hasDegree);
  setVisibility(intentGroup, hasCurrentLicense && hasDegree && hasCurrentState);
  setVisibility(targetStateGroup, !hasCurrentLicense ? hasDegree : hasIntent && hasDegree && hasCurrentState && isTransferIntent);
  targetStateLabel.textContent = hasCurrentLicense
    ? "Where do you want to transfer?"
    : "Where do you want your first license?";

  if (isTransferIntent && stateSelect.value && stateSelect.value === fromStateSelect.value) {
    const nextState = data.states.find((state) => state.id !== fromStateSelect.value);
    stateSelect.value = nextState.id;
  }

  if (hasCurrentLicense && !isTransferIntent) {
    stateSelect.value = fromStateSelect.value;
  }

  const isComplete = isQuestionnaireComplete();
  startButton.disabled = !isComplete;
  setVisibility(questionActions, isComplete);
  renderQuestionFlow();

  if (status === "none") return "get-provisional";
  if (status === "provisional" && isTransferIntent) return "transfer-provisional";
  if (status === "full" && isTransferIntent) return "transfer-full";
  if (status === "provisional" && wantsMaintenance) return "maintain-provisional";
  if (status === "full" && wantsMaintenance) return "maintain-full";
  if (status === "full") return "maintain-full";
  return "full-license";
}

function render() {
  renderAuth();
  if (!currentProfile()) {
    appShell.classList.add("home-mode");
    return;
  }

  goalSelect.value = deriveGoal();
  saveCurrentAnswers();

  if (!isQuestionnaireComplete()) {
    appShell.classList.add("home-mode");
    return;
  }

  const goal = currentGoal();
  const pathway = currentPathway();
  const state = data.states.find((item) => item.id === stateSelect.value);
  const degree = data.degrees.find((item) => item.id === degreeSelect.value);
  const sourceState = data.states.find((item) => item.id === fromStateSelect.value);
  const isTransfer = goal.id.includes("transfer");

  if (isTransfer) {
    const licenseLevel = goal.id === "transfer-full" ? "full license" : "provisional license";
    resultTitle.textContent = `Transferring a ${licenseLevel} in ${degree.name} from ${sourceState.name} to ${state.name}`;
  } else {
    resultTitle.textContent = `${readableGoalNames[goal.id]} in ${degree.name} in ${state.name}`;
  }
  resultContext.textContent = "";

  renderSteps(pathway);
  renderSidebar(pathway, state, sourceState, isTransfer);
}

stateSelect.dataset.placeholder = "Choose a state";
degreeSelect.dataset.placeholder = "Choose a discipline";
fromStateSelect.dataset.placeholder = "Choose your state";

fillSelect(stateSelect, data.states);
fillSelect(degreeSelect, data.degrees);
fillSelect(goalSelect, data.goals);
fillSelect(fromStateSelect, data.states);
fillSelectWithoutPlaceholder(sidebarDegreeSelect, data.degrees);
fillSelectWithoutPlaceholder(sidebarFromStateSelect, data.states);
fillSelectWithoutPlaceholder(sidebarStateSelect, data.states);

function setCurrentStatus(status) {
  document.querySelector(`input[name='licenseStatus'][value='${status}']`).checked = true;
}

intentSelect.addEventListener("change", () => {
  stateSelect.value = "";
  render();
});

degreeSelect.addEventListener("change", () => {
  fromStateSelect.value = "";
  stateSelect.value = "";
  render();
});

fromStateSelect.addEventListener("change", () => {
  stateSelect.value = "";
  render();
});

stateSelect.addEventListener("change", render);

questionFlow.addEventListener("click", (event) => {
  const card = event.target.closest("[data-question]");
  if (!card) return;

  const value = card.dataset.value;

  if (card.dataset.question === "discipline") {
    degreeSelect.value = value;
    fromStateSelect.value = "";
    intentSelect.value = "";
    stateSelect.value = "";
  }

  if (card.dataset.question === "current-state") {
    fromStateSelect.value = value;
    intentSelect.value = "";
    stateSelect.value = "";
  }

  if (card.dataset.question === "intent") {
    intentSelect.value = value;
    stateSelect.value = value === "transfer" ? "" : fromStateSelect.value;
  }

  if (card.dataset.question === "target-state") {
    stateSelect.value = value;
  }

  render();
});

document.querySelectorAll("input[name='licenseStatus']").forEach((radio) => {
  radio.addEventListener("change", () => {
    intentSelect.value = "";
    degreeSelect.value = "";
    fromStateSelect.value = "";
    stateSelect.value = "";
    render();
  });
});

sidebarStatusSelect.addEventListener("change", () => {
  setCurrentStatus(sidebarStatusSelect.value);
  fillActionSelect(sidebarActionSelect, sidebarStatusSelect.value, false);
  intentSelect.value = sidebarActionSelect.value;
  keepSidebarPathwayComplete();
  appShell.classList.remove("home-mode");
  render();
});

sidebarActionSelect.addEventListener("change", () => {
  intentSelect.value = sidebarActionSelect.value;
  keepSidebarPathwayComplete();
  appShell.classList.remove("home-mode");
  render();
});

sidebarDegreeSelect.addEventListener("change", () => {
  degreeSelect.value = sidebarDegreeSelect.value;
  keepSidebarPathwayComplete();
  appShell.classList.remove("home-mode");
  render();
});

sidebarFromStateSelect.addEventListener("change", () => {
  fromStateSelect.value = sidebarFromStateSelect.value;
  keepSidebarPathwayComplete();
  appShell.classList.remove("home-mode");
  render();
});

sidebarStateSelect.addEventListener("change", () => {
  stateSelect.value = sidebarStateSelect.value;
  keepSidebarPathwayComplete();
  appShell.classList.remove("home-mode");
  render();
});

function completeSignIn(profile, id, message) {
  localStorage.setItem("license-navigator:active-profile", id);
  authEmailInput.value = profile.email;
  authPasswordInput.value = "";
  authGateEmailInput.value = profile.email;
  authGatePasswordInput.value = "";
  authGateFirstNameInput.value = profile.firstName || "";
  authGateLastNameInput.value = profile.lastName || "";
  authGateCreateEmailInput.value = profile.email;
  authGateCreatePasswordInput.value = "";
  authGateMessage.textContent = message;
  restoreSavedAnswers(id);
  renderAuth();
  render();
}

async function signInWithEmail(emailInput, passwordInput) {
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  if (!email) {
    authGateMessage.textContent = "Enter your email address to sign in.";
    emailInput.focus();
    return;
  }

  if (!password) {
    authGateMessage.textContent = "Enter your password to sign in.";
    passwordInput.focus();
    return;
  }

  const id = normalizeProfileId(email);
  const profiles = getProfiles();
  const profile = profiles[id];

  if (!profile) {
    setAuthMode("create");
    authGateMessage.textContent = "No account found for that email. Create an account here.";
    authGateCreateEmailInput.value = email;
    authGateFirstNameInput.focus();
    return;
  }

  const passwordHash = await hashPassword(password);
  if (profile.passwordHash && profile.passwordHash !== passwordHash) {
    authGateMessage.textContent = "That password does not match this account.";
    passwordInput.focus();
    return;
  }

  if (!profile.passwordHash) {
    setAuthMode("create");
    authGateMessage.textContent = "This saved account needs a password. Finish setting it up here.";
    authGateCreateEmailInput.value = email;
    authGateFirstNameInput.value = profile.firstName || profile.name || "";
    authGateLastNameInput.value = profile.lastName || "";
    authGateCreatePasswordInput.focus();
    return;
  }

  completeSignIn(profile, id, "Signed in. Your saved answers have been loaded.");
}

async function createAccount(firstNameInput, lastNameInput, emailInput, passwordInput) {
  const email = emailInput.value.trim().toLowerCase();
  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const password = passwordInput.value;
  if (!email) {
    authGateMessage.textContent = "Enter an email address before creating an account.";
    emailInput.focus();
    return;
  }

  const id = normalizeProfileId(email);
  const profiles = getProfiles();

  if (profiles[id]?.passwordHash) {
    setAuthMode("signin");
    authGateMessage.textContent = "That account already exists. Sign in here.";
    authGateEmailInput.value = email;
    authGatePasswordInput.focus();
    return;
  }

  if (!firstName) {
    authGateMessage.textContent = "Enter your first name to create an account.";
    firstNameInput.focus();
    return;
  }

  if (!lastName) {
    authGateMessage.textContent = "Enter your last name to create an account.";
    lastNameInput.focus();
    return;
  }

  if (!password) {
    authGateMessage.textContent = "Create a password for this account.";
    passwordInput.focus();
    return;
  }

  const passwordHash = await hashPassword(password);
  profiles[id] = {
    email,
    firstName,
    lastName,
    name: `${firstName} ${lastName}`,
    passwordHash,
    updatedAt: new Date().toISOString()
  };
  setProfiles(profiles);
  completeSignIn(profiles[id], id, "Account created. You can start your pathway now.");
}

function sendPasswordResetLink(emailInput) {
  const email = emailInput.value.trim().toLowerCase();

  if (!email) {
    authGateMessage.textContent = "Enter your account email to reset your password.";
    emailInput.focus();
    return;
  }

  const id = normalizeProfileId(email);
  const profiles = getProfiles();
  const profile = profiles[id];

  if (!profile) {
    authGateMessage.textContent = "No account found for that email.";
    emailInput.focus();
    return;
  }

  authGateEmailInput.value = email;
  authGateMessage.textContent = `Password reset email is not connected yet for this local version. A hosted email service is needed to send a reset link to ${email}.`;
}

authSignInButton.addEventListener("click", () => {
  signInWithEmail(authEmailInput, authPasswordInput);
});

authGateButton.addEventListener("click", () => {
  signInWithEmail(authGateEmailInput, authGatePasswordInput);
});

authCreateButton.addEventListener("click", () => {
  createAccount(authGateFirstNameInput, authGateLastNameInput, authGateCreateEmailInput, authGateCreatePasswordInput);
});

authForgotButton.addEventListener("click", () => {
  setAuthMode("reset");
});

authResetButton.addEventListener("click", () => {
  sendPasswordResetLink(authResetEmailInput);
});

authModeToggle.addEventListener("click", () => {
  setAuthMode(authGate.classList.contains("create-mode") ? "signin" : "create");
});

[authEmailInput, authPasswordInput, authGateEmailInput, authGatePasswordInput, authGateFirstNameInput, authGateLastNameInput, authGateCreateEmailInput, authGateCreatePasswordInput, authResetEmailInput].forEach((input) => {
  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const isCreateInput = [authGateFirstNameInput, authGateLastNameInput, authGateCreateEmailInput, authGateCreatePasswordInput].includes(input);
    if (isCreateInput) {
      createAccount(authGateFirstNameInput, authGateLastNameInput, authGateCreateEmailInput, authGateCreatePasswordInput);
      return;
    }
    const isResetInput = input === authResetEmailInput;
    if (isResetInput) {
      sendPasswordResetLink(authResetEmailInput);
      return;
    }
    const isGateInput = input === authGateEmailInput || input === authGatePasswordInput;
    signInWithEmail(isGateInput ? authGateEmailInput : authEmailInput, isGateInput ? authGatePasswordInput : authPasswordInput);
  });
});

authSignOutButton.addEventListener("click", () => {
  localStorage.removeItem("license-navigator:active-profile");
  authEmailInput.value = "";
  authPasswordInput.value = "";
  authGateEmailInput.value = "";
  authGatePasswordInput.value = "";
  authGateFirstNameInput.value = "";
  authGateLastNameInput.value = "";
  authGateCreateEmailInput.value = "";
  authGateCreatePasswordInput.value = "";
  authResetEmailInput.value = "";
  authGateMessage.textContent = "";
  setAuthMode("signin");
  resetQuestionnaire();
  renderAuth();
  render();
});

stepsList.addEventListener("change", async (event) => {
  if (event.target.matches("[data-component-upload]")) {
    const file = event.target.files?.[0];
    if (!file) return;
    const stepIndex = Number(event.target.dataset.stepIndex);
    const componentIndex = Number(event.target.dataset.componentIndex);

    try {
      await setStoredUpload(stepIndex, componentIndex, file);
      render();
    } catch {
      event.target.value = "";
    }
    return;
  }

  if (event.target.matches("[data-step-manual-completed]")) {
    const index = Number(event.target.dataset.stepIndex);
    const checkedSteps = getCheckedSteps().filter((stepIndex) => stepIndex !== index);

    if (event.target.checked) {
      checkedSteps.push(index);
    }

    setCheckedSteps(checkedSteps);
    render();
    return;
  }

  if (event.target.matches("[data-degree-completed]")) {
    const index = Number(event.target.dataset.stepIndex);
    if (event.target.checked && !selectedProgramIsAccredited(index)) {
      event.target.checked = false;
      localStorage.removeItem(degreeCompletedKey(index));
      return;
    }
    localStorage.setItem(degreeCompletedKey(index), String(event.target.checked));
    render();
    return;
  }

  if (event.target.matches("[data-component-check]")) {
    const stepIndex = Number(event.target.dataset.stepIndex);
    const componentIndex = Number(event.target.dataset.componentIndex);
    const checkedItems = getComponentChecks(stepIndex).filter((itemIndex) => itemIndex !== componentIndex);

    if (event.target.checked) {
      checkedItems.push(componentIndex);
    }

    setComponentChecks(stepIndex, checkedItems);
    render();
    return;
  }

  if (event.target.matches("[data-temporary-choice]")) {
    const stepIndex = Number(event.target.dataset.stepIndex);
    const componentIndex = Number(event.target.dataset.componentIndex);
    const approval = getTemporaryApproval(stepIndex, componentIndex);
    approval.choice = event.target.value;
    if (approval.choice === "no") {
      delete approval.supervisorFirstName;
      delete approval.supervisorLastName;
      delete approval.supervisorEmail;
    }
    setTemporaryApproval(stepIndex, componentIndex, approval);
    render();
    return;
  }

  if (event.target.matches("[data-temporary-field]")) {
    const stepIndex = Number(event.target.dataset.stepIndex);
    const componentIndex = Number(event.target.dataset.componentIndex);
    const approval = getTemporaryApproval(stepIndex, componentIndex);
    approval.choice = "yes";
    approval[event.target.dataset.field] = event.target.value;
    setTemporaryApproval(stepIndex, componentIndex, approval);
    render();
    return;
  }

  if (event.target.matches("[data-address-field]")) {
    const stepIndex = Number(event.target.dataset.stepIndex);
    const componentIndex = Number(event.target.dataset.componentIndex);
    const address = getAddress(stepIndex, componentIndex);
    address[event.target.dataset.field] = event.target.value;
    if (event.target.dataset.field === "additionalBusinessAddress" && event.target.value !== "yes") {
      ["additionalStreet1", "additionalStreet2", "additionalCity", "additionalState", "additionalZip", "additionalCountry", "additionalEmail", "additionalPhone"]
        .forEach((field) => delete address[field]);
    }
    setAddress(stepIndex, componentIndex, address);
    render();
    return;
  }

  if (event.target.matches("[data-endorser-field]")) {
    const stepIndex = Number(event.target.dataset.stepIndex);
    const componentIndex = Number(event.target.dataset.componentIndex);
    const endorser = getEndorser(stepIndex, componentIndex);
    endorser[event.target.dataset.field] = event.target.value;
    setEndorser(stepIndex, componentIndex, endorser);
    render();
    return;
  }

  if (event.target.matches("[data-step-note-index]")) {
    return;
  }
});

stepsList.addEventListener("input", (event) => {
  if (event.target.matches("[data-program-input]")) {
    const index = Number(event.target.dataset.stepIndex);
    localStorage.setItem(programKey(index), event.target.value);
    const hasMatch = updateProgramResult(event.target);
    if (!hasMatch && localStorage.getItem(degreeCompletedKey(index)) === "true") {
      localStorage.removeItem(degreeCompletedKey(index));
      render();
    }
    return;
  }

  if (event.target.matches("[data-temporary-field]")) {
    const stepIndex = Number(event.target.dataset.stepIndex);
    const componentIndex = Number(event.target.dataset.componentIndex);
    const approval = getTemporaryApproval(stepIndex, componentIndex);
    approval.choice = "yes";
    approval[event.target.dataset.field] = event.target.value;
    setTemporaryApproval(stepIndex, componentIndex, approval);
    return;
  }

  if (event.target.matches("[data-address-field]")) {
    const stepIndex = Number(event.target.dataset.stepIndex);
    const componentIndex = Number(event.target.dataset.componentIndex);
    const address = getAddress(stepIndex, componentIndex);
    address[event.target.dataset.field] = event.target.value;
    if (event.target.dataset.field === "additionalBusinessAddress" && event.target.value !== "yes") {
      ["additionalStreet1", "additionalStreet2", "additionalCity", "additionalState", "additionalZip", "additionalCountry", "additionalEmail", "additionalPhone"]
        .forEach((field) => delete address[field]);
    }
    setAddress(stepIndex, componentIndex, address);
    return;
  }

  if (event.target.matches("[data-endorser-field]")) {
    const stepIndex = Number(event.target.dataset.stepIndex);
    const componentIndex = Number(event.target.dataset.componentIndex);
    const endorser = getEndorser(stepIndex, componentIndex);
    endorser[event.target.dataset.field] = event.target.value;
    setEndorser(stepIndex, componentIndex, endorser);
    return;
  }

  if (!event.target.matches("[data-step-note-index]")) return;
  localStorage.setItem(notesKey(Number(event.target.dataset.stepNoteIndex)), event.target.value);
});

stepsList.addEventListener("click", (event) => {
  const uploadDownload = event.target.closest("[data-upload-download]");
  if (uploadDownload) {
    event.preventDefault();
    event.stopPropagation();
    const stepIndex = Number(uploadDownload.dataset.stepIndex);
    const componentIndex = Number(uploadDownload.dataset.componentIndex);
    const upload = getStoredUpload(stepIndex, componentIndex);
    downloadStoredUpload(upload);
    localStorage.setItem(componentDownloadKey(stepIndex, componentIndex), "true");
    render();
    return;
  }

  const uploadRemove = event.target.closest("[data-upload-remove]");
  if (uploadRemove) {
    event.preventDefault();
    event.stopPropagation();
    removeStoredUpload(Number(uploadRemove.dataset.stepIndex), Number(uploadRemove.dataset.componentIndex));
    render();
    return;
  }

  const documentDownload = event.target.closest("[data-document-download]");
  if (documentDownload) {
    event.preventDefault();
    event.stopPropagation();

    const file = window.documentDownloadFiles?.[documentDownload.dataset.documentKey];
    if (!file) return;
    const binary = atob(file.base64);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    const url = URL.createObjectURL(new Blob([bytes], { type: file.mime }));
    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = file.filename;
    downloadLink.style.display = "none";
    document.body.append(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }

  const stepLink = event.target.closest("[data-step-link]");
  if (stepLink) {
    localStorage.setItem(linkVisitedKey(Number(stepLink.dataset.stepLink), Number(stepLink.dataset.stepLinkIndex || 0)), "true");
    setTimeout(render, 0);
    return;
  }

  const toggle = event.target.closest(".step-toggle");
  if (!toggle) return;

  const detail = toggle.closest(".step-main").querySelector(".step-detail");
  const icon = toggle.querySelector(".toggle-icon");
  if (!detail || !icon) return;

  const isExpanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!isExpanded));
  icon.textContent = isExpanded ? "+" : "-";
  detail.hidden = isExpanded;
});

resetButton.addEventListener("click", () => {
  localStorage.removeItem(checkedKey());
  currentPathway().steps.forEach((step, index) => {
    const links = stepLinks(step);
    if (links.length > 0) {
      localStorage.removeItem(legacyLinkVisitedKey(index));
      links.forEach((_, linkIndex) => {
        localStorage.removeItem(linkVisitedKey(index, linkIndex));
      });
    }
    if (isProgramLookupStep(step)) {
      localStorage.removeItem(programKey(index));
      localStorage.removeItem(degreeCompletedKey(index));
    }
    if (isComponentChecklistStep(step)) {
      localStorage.removeItem(componentChecklistKey(index));
      step.components.forEach((component, itemIndex) => {
        if (component?.upload) {
          removeStoredUpload(index, itemIndex);
        }
        if (component?.type === "temporaryApproval") {
          localStorage.removeItem(temporaryApprovalKey(index, itemIndex));
        }
        if (component?.type === "address") {
          localStorage.removeItem(addressKey(index, itemIndex));
        }
        if (component?.type === "endorser") {
          localStorage.removeItem(endorserKey(index, itemIndex));
        }
      });
    }
  });
  render();
});

startButton.addEventListener("click", () => {
  render();
  appShell.classList.remove("home-mode");
  saveCurrentAnswers();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

if (currentProfile()) {
  restoreSavedAnswers();
}
setAuthMode("signin");
render();

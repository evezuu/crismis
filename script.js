const GIFTS = ["gift1.png, gift2.png, gift3.png"];

const firebaseConfig = {
    apiKey: "AIzaSyCit58-vHlxkrl59SMyN0XjseVRnMM5mBM",
    authDomain: "tree-662bd.firebaseapp.com",
    databaseURL: "https://tree-662bd-default-rtdb.firebaseio.com",
    projectId: "tree-662bd",
    appId: "1:699976237311:web:fea9fe09cd542830390cca"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("buttoon");
const cancelButton = document.getElementById("buttooncancel");

const writeBox = document.getElementById("boxwrite");
const form = document.getElementById("form");
const picker = document.getElementById("picker");
const nameInput = document.getElementById("namehere");
const messageInput = document.getElementById("messagehere");
const formCancel = document.getElementById("cancelform");

const readBox = document.getElementById("readingmessage");
const readGift = document.getElementById("giftread");
const readMessage = document.getElementById("seemessage");
const readName = document.getElementById("seename");
const closeButton = document.getElementById("closingbutton");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function (event) {
        event.stopPropagation();
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });

    tree.appendChild(image);

    giftCount = giftCount + 1;
    count.textContent = giftCount + (giftCount === 1 ? " gift" : " gifts");
  }


    notebook.on("child_added", function (snapshot) {
        showGift(snapshot.val());
});

hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);

    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });

    messageInput.value = "";
    writeBox.close();
  });

formCancel.addEventListener("click", function () {
    writeBox.close();
});

closeButton.addEventListener("click", function () {
    readBox.close();
});
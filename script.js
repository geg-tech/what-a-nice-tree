const firebaseConfig = {
  apiKey: "AIzaSyCTQd2_hRh171ZQYE443lN8n40rii8P3Hg",
  authDomain: "what-a-nice-tree.firebaseapp.com",
  databaseURL: "https://what-a-nice-tree-default-rtdb.firebaseio.com",
  projectId: "what-a-nice-tree",
  storageBucket: "what-a-nice-tree.firebasestorage.app",
  messagingSenderId: "812899868972",
  appId: "1:812899868972:web:7e1cf84a0ab1f42e810c89"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const giftButton = document.getElementById("giftButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const formCancel = document.getElementById("formCancel");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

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
 
    image.addEventListener("click", function () {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "~ " + gift.name;
        readBox.showModal();
    });
 
    tree.appendChild(image);
 
    giftCount = giftCount + 1;
    count.textContent = "WOAHHH " + giftCount + " GIFTS!!!";
}

notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

giftButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    giftButton.hidden = true;
    cancelButton.hidden = false;
});
 
function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    giftButton.hidden = false;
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

closeButton.addEventListener("click", function() {
    readBox.close();
});
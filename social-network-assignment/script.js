/* ── DATA ── */
const people = [
  {name:"Priya Sharma",   handle:"@priyasharma",  img:"https://i.pravatar.cc/100?img=5",  bio:"Photographer & storyteller"},
  {name:"Arjun Mehta",    handle:"@arjunmehta",   img:"https://i.pravatar.cc/100?img=12", bio:"Building things on the internet"},
  {name:"Ananya Patel",   handle:"@ananyapatel",  img:"https://i.pravatar.cc/100?img=44", bio:"Coffee, books & good design"},
  {name:"Rohan Verma",    handle:"@rohanverma",   img:"https://i.pravatar.cc/100?img=13", bio:"Music producer"},
  {name:"Kavya Nair",     handle:"@kavyanair",    img:"https://i.pravatar.cc/100?img=49", bio:"Travel enthusiast"},
  {name:"Vikram Singh",   handle:"@vikramsingh",  img:"https://i.pravatar.cc/100?img=14", bio:"Developer & creator"}
];

let friendRequests = [
  {name:"Sneha Iyer",     handle:"@snehaiyer",    img:"https://i.pravatar.cc/100?img=32", bio:"UX designer & artist"},
  {name:"Karan Malhotra", handle:"@karanm",       img:"https://i.pravatar.cc/100?img=15", bio:"Entrepreneur & traveler"}
];

let posts = [
  {id:1, name:"Priya Sharma",  handle:"@priyasharma",  img:"https://i.pravatar.cc/100?img=5",  time:"12 min ago",  text:"A little reminder to slow down, notice the details, and enjoy the process. 🌿 #DailyInspiration #CreativeMinds", photo:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800", likes:128, comments:["Love this! — Ananya","Beautiful ✨ — Arjun"], liked:false, shares:4},
  {id:2, name:"Arjun Mehta",   handle:"@arjunmehta",   img:"https://i.pravatar.cc/100?img=12", time:"1 hour ago",   text:"Spent the weekend building a tiny side project. Shipping something is always better than waiting for perfect. 🚀 #BuildInPublic #TechForGood", likes:86, comments:["Needed this! — Rahul"], liked:false, shares:2},
  {id:3, name:"Ananya Patel",  handle:"@ananyapatel",  img:"https://i.pravatar.cc/100?img=44", time:"3 hours ago",  text:"Sunday mood: a good book, a warm cup of chai, and absolutely no rush. ☕📚 #WeekendVibes", photo:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800", likes:204, comments:[], liked:false, shares:9}
];

let selectedAttachment = null, activeChat = null;

let conversations = [
  {id:1, name:"Priya Sharma",  img:"https://i.pravatar.cc/100?img=5",  isGroup:false, unread:1, messages:[{text:"Hey Rahul! How have you been?",mine:false,sender:"Priya Sharma"},{text:"Doing great! Working on a new project.",mine:true,sender:"Rahul"},{text:"That sounds exciting!",mine:false,sender:"Priya Sharma"}]},
  {id:2, name:"Arjun Mehta",   img:"https://i.pravatar.cc/100?img=12", isGroup:false, unread:1, messages:[{text:"Did you see the new design trends?",mine:false,sender:"Arjun Mehta"},{text:"Yes! Loved the minimal layouts.",mine:true,sender:"Rahul"}]},
  {id:3, name:"Ananya Patel",  img:"https://i.pravatar.cc/100?img=44", isGroup:false, unread:0, messages:[{text:"Chai this weekend?",mine:false,sender:"Ananya Patel"}]},
  {id:4, name:"Design Dost 🎨",img:"https://i.pravatar.cc/100?img=20", isGroup:true,  unread:0, members:["Priya Sharma","Arjun Mehta","Ananya Patel"], messages:[{text:"Welcome to Design Dost chat!",mine:false,sender:"Priya Sharma"},{text:"Excited to collaborate 🎉",mine:true,sender:"Rahul"}]}
];

let notifications = [
  {type:"like",    icon:"♡", title:"Priya Sharma liked your post",          detail:"Your post about creative thinking got a like.",  time:"8 minutes ago",  unread:true},
  {type:"comment", icon:"💬",title:"Arjun Mehta commented on your post",    detail:"\"This is such a good reminder!\"",              time:"35 minutes ago", unread:true},
  {type:"friend",  icon:"♧", title:"Ananya Patel sent you a friend request",detail:"You have a new connection waiting.",             time:"2 hours ago",    unread:true},
  {type:"message", icon:"✉", title:"Rohan Verma sent you a message",        detail:"Hey! Are you joining the community meetup?",     time:"Yesterday",      unread:true},
  {type:"like",    icon:"♡", title:"Kavya Nair liked your photo",           detail:"Your sunset photo is getting attention.",        time:"Yesterday",      unread:false},
  {type:"friend",  icon:"♧", title:"Vikram Singh accepted your request",    detail:"You and Vikram are now friends.",                time:"2 days ago",     unread:false}
];

/* ── HELPERS ── */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ── NAVIGATION ── */
function navigate(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(page + "Page")?.classList.add("active");
  document.querySelectorAll(".nav-link").forEach(a => a.classList.toggle("active", a.dataset.page === page));
  window.scrollTo({top:0, behavior:"smooth"});
  closeSidebar();
  if (page === "profile")       renderProfile();
  if (page === "friends")       { renderFriends(); renderFriendRequests(); }
  if (page === "messages")      renderConversations();
  if (page === "notifications") renderNotifications();
  if (page === "explore")       renderExplore();
  if (page === "reels")         renderReels();
  if (page === "search")        { $("#searchPageInput").focus(); renderSearchPage(""); }
}

document.querySelectorAll("[data-page]").forEach(el =>
  el.addEventListener("click", e => { e.preventDefault(); navigate(el.dataset.page); })
);

/* ── MOBILE SIDEBAR ── */
const sidebar = $("#sidebar"), overlay = $("#sidebarOverlay");
function openSidebar()  { sidebar.classList.add("open"); overlay.classList.add("open"); }
function closeSidebar() { sidebar.classList.remove("open"); overlay.classList.remove("open"); }
$("#hamburger").onclick = openSidebar;
overlay.onclick = closeSidebar;

/* ── DARK MODE ── */
$("#themeBtn").onclick = () => {
  document.body.classList.toggle("dark");
  $("#themeLabel").textContent = document.body.classList.contains("dark") ? "Light mode" : "Dark mode";
};

/* ── GLOBAL SEARCH ── */
const searchInput = $("#globalSearch");
const searchDropdown = $("#searchDropdown");

searchInput.addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) { searchDropdown.classList.remove("open"); return; }
  const matchedPeople = people.filter(p => p.name.toLowerCase().includes(q) || p.handle.toLowerCase().includes(q));
  const tags = ["#CreativeMinds","#WeekendVibes","#TechForGood","#DailyInspiration","#BuildInPublic"].filter(t => t.toLowerCase().includes(q));
  let html = "";
  matchedPeople.forEach(p => {
    html += `<div class="search-result" data-search-page="friends" data-search-friend="${esc(p.name)}">
      <img src="${p.img}" alt=""><div><strong>${esc(p.name)}</strong><small>${esc(p.handle)}</small></div></div>`;
  });
  tags.forEach(t => {
    html += `<div class="search-result" data-search-tag="${esc(t)}"><span class="tag-result">${esc(t)}</span></div>`;
  });
  if (!html) html = `<div class="search-result"><span style="color:var(--muted)">No results for "${esc(q)}"</span></div>`;
  searchDropdown.innerHTML = html;
  searchDropdown.classList.add("open");
});

document.addEventListener("click", e => {
  if (!e.target.closest(".search-wrap")) searchDropdown.classList.remove("open");
  const res = e.target.closest(".search-result");
  if (!res) return;
  if (res.dataset.searchPage) {
    navigate(res.dataset.searchPage);
    if (res.dataset.searchFriend) { $("#friendSearch").value = res.dataset.searchFriend; renderFriends(); }
  }
  if (res.dataset.searchTag) {
    navigate("home");
    const matched = posts.filter(p => p.text.includes(res.dataset.searchTag));
    renderPosts($("#feedList"), matched.length ? matched : posts);
  }
  searchDropdown.classList.remove("open");
  searchInput.value = "";
});

/* ── SEARCH PAGE ── */
function renderSearchPage(q) {
  const results = q ? people.filter(p => p.name.toLowerCase().includes(q) || p.handle.toLowerCase().includes(q)) : people;
  $("#searchPageResults").innerHTML = `<div class="search-people-grid">${
    results.map(p => `<div class="friend-card">
      <img src="${p.img}" alt="">
      <strong>${esc(p.name)}</strong>
      <small>${esc(p.handle)}</small>
      <small style="margin-bottom:10px;display:block">${esc(p.bio)}</small>
      <button data-message="${esc(p.name)}">Message</button>
    </div>`).join("")
  }</div>`;
}
$("#searchPageInput").addEventListener("input", e => renderSearchPage(e.target.value.trim().toLowerCase()));

/* ── TRENDING ── */
document.querySelectorAll(".trend[data-tag]").forEach(el => {
  el.addEventListener("click", () => {
    navigate("home");
    const matched = posts.filter(p => p.text.includes(el.dataset.tag));
    renderPosts($("#feedList"), matched.length ? matched : posts);
    $("#feedList").scrollIntoView({behavior:"smooth"});
  });
});

/* ── STORIES ── */
const storyPeople = [
  {name:"Your Story", img:"https://i.pravatar.cc/100?img=47", add:true},
  {name:"Priya",      img:"https://i.pravatar.cc/100?img=5"},
  {name:"Arjun",      img:"https://i.pravatar.cc/100?img=12"},
  {name:"Ananya",     img:"https://i.pravatar.cc/100?img=44"},
  {name:"Rohan",      img:"https://i.pravatar.cc/100?img=13"},
  {name:"Kavya",      img:"https://i.pravatar.cc/100?img=49"}
];

function renderStories() {
  $("#storiesBar").innerHTML = storyPeople.map((s,i) => `
    <div class="story ${s.add?"add-story":""}" data-story="${i}">
      <div class="story-ring">${s.add
        ? `<div>＋</div>`
        : `<img src="${s.img}" alt="${esc(s.name)}">`}
      </div>
      <span>${esc(s.name)}</span>
    </div>`).join("");
}

document.addEventListener("click", e => {
  const story = e.target.closest("[data-story]");
  if (!story) return;
  const s = storyPeople[Number(story.dataset.story)];
  if (s.add) return;
  $("#storyImg").src = s.img.replace("100","300");
  $("#storyName").textContent = s.name + "'s Story";
  $("#storyDialog").showModal();
});
$("#storyClose").onclick = () => $("#storyDialog").close();

/* ── POSTS ── */
function renderPosts(target, items) {
  target.innerHTML = items.map(p => `
    <article class="card post-card" data-id="${p.id}">
      <div class="post-head">
        <img src="${p.img}" alt="" data-view-profile="${esc(p.handle)}">
        <div class="post-author">
          <strong data-view-profile="${esc(p.handle)}">${esc(p.name)}</strong>
          <small>${esc(p.handle)} · ${p.time}</small>
        </div>
        <span class="post-menu">•••</span>
      </div>
      <p class="post-text">${esc(p.text)}</p>
      ${p.photo ? `<img class="post-image" src="${p.photo}" alt="">` : ""}
      ${p.video ? `<video class="post-video" src="${p.video}" controls></video>` : ""}
      <div class="post-stats">
        <span>♡ ${p.likes} likes</span>
        <span>${p.comments.length} comments · ${p.shares||0} shares</span>
      </div>
      <div class="post-actions">
        <button class="post-action ${p.liked?"liked":""}" data-action="like">♡ Like</button>
        <button class="post-action" data-action="comment">💬 Comment</button>
        <button class="post-action" data-action="share">↗ Share</button>
      </div>
      <div class="comments">${p.comments.map(c=>`<p>${esc(c)}</p>`).join("")}</div>
      <form class="comment-box"><input placeholder="Write a comment…" aria-label="Comment"><button>Post</button></form>
    </article>`).join("");
}

function renderFeed() {
  let list = [...posts];
  const f = $("#feedFilter").value;
  if (f === "popular") list.sort((a,b) => b.likes - a.likes);
  if (f === "latest")  list.reverse();
  renderPosts($("#feedList"), list);
}
$("#feedFilter").addEventListener("change", renderFeed);

/* ── COMPOSER ── */
$("#publishBtn").addEventListener("click", () => {
  const text = $("#postText").value.trim();
  if (!text && !selectedAttachment) return alert("Write something or attach a photo/video first.");
  const post = {id:Date.now(), name:$("#profileName").textContent, handle:"@rahulgupta", img:"https://i.pravatar.cc/100?img=47", time:"Just now", text, likes:0, comments:[], liked:false, shares:0};
  if (selectedAttachment) {
    const url = URL.createObjectURL(selectedAttachment);
    if (selectedAttachment.type.startsWith("image/")) post.photo = url;
    else post.video = url;
  }
  posts.unshift(post);
  $("#postText").value = "";
  selectedAttachment = null;
  $("#attachmentPreview").textContent = "";
  renderFeed();
  $("#postCount").textContent = posts.filter(p => p.handle === "@rahulgupta").length;
  notifications.unshift({type:"like", icon:"✦", title:"Your post was published!", detail:text.slice(0,60)+(text.length>60?"…":""), time:"Just now", unread:true});
  updateBadges();
});

function attachFile(input) {
  input.addEventListener("change", () => {
    selectedAttachment = input.files[0] || null;
    $("#attachmentPreview").textContent = selectedAttachment ? `Attached: ${selectedAttachment.name}` : "";
  });
}
attachFile($("#imageInput"));
attachFile($("#videoInput"));

/* ── POST INTERACTIONS ── */
document.addEventListener("click", e => {
  if (e.target.dataset.viewProfile) {
    if (e.target.dataset.viewProfile === "@rahulgupta") navigate("profile");
    return;
  }
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const card = btn.closest(".post-card");
  if (!card) return;
  const post = posts.find(p => p.id === Number(card.dataset.id));
  if (!post) return;
  if (btn.dataset.action === "like") {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    renderFeed();
    if (post.liked) {
      notifications.unshift({type:"like", icon:"♡", title:`You liked ${post.name}'s post`, detail:post.text.slice(0,60), time:"Just now", unread:false});
      updateBadges();
    }
  }
  if (btn.dataset.action === "comment") card.querySelector(".comment-box input").focus();
  if (btn.dataset.action === "share") {
    post.shares = (post.shares||0) + 1;
    navigator.clipboard?.writeText(location.href).catch(()=>{});
    renderFeed();
    notifications.unshift({type:"like", icon:"↗", title:`You shared ${post.name}'s post`, detail:post.text.slice(0,60), time:"Just now", unread:false});
    updateBadges();
    alert("Post link copied (demo).");
  }
});

document.addEventListener("submit", e => {
  if (!e.target.matches(".comment-box")) return;
  e.preventDefault();
  const card = e.target.closest(".post-card");
  const p = posts.find(x => x.id === Number(card.dataset.id));
  const v = e.target.querySelector("input").value.trim();
  if (v) {
    p.comments.push(`${v} — Rahul`);
    e.target.querySelector("input").value = "";
    renderFeed();
    notifications.unshift({type:"comment", icon:"💬", title:`You commented on ${p.name}'s post`, detail:v.slice(0,60), time:"Just now", unread:false});
    updateBadges();
  }
});

/* ── SUGGESTIONS ── */
function renderSuggestions() {
  $("#suggestedPeople").innerHTML = people.slice(0,3).map((p,i) => `
    <div class="person-row">
      <img src="${p.img}" alt="">
      <div><strong>${esc(p.name)}</strong><small>${esc(p.bio)}</small></div>
      <button class="add-friend" data-add="${i}">＋ Add</button>
    </div>`).join("");
}

/* ── EXPLORE ── */
const exploreImgs = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
  "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600",
  "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=600",
  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600",
  "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600"
];
function renderExplore() {
  $("#exploreGrid").innerHTML = exploreImgs.map(src => `<img src="${src}" alt="" loading="lazy">`).join("");
}

/* ── REELS ── */
const reelsData = [
  {img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400", name:"Priya Sharma",  caption:"Morning in the mountains 🏔️"},
  {img:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400", name:"Arjun Mehta",   caption:"Street food tour in Delhi 🍛"},
  {img:"https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400", name:"Ananya Patel",  caption:"Sunset at Marine Drive 🌅"},
  {img:"https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400", name:"Rohan Verma",   caption:"Monsoon vibes ☔"},
  {img:"https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=400", name:"Kavya Nair",    caption:"Kerala backwaters 🚣"},
  {img:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400", name:"Vikram Singh",  caption:"Rajasthan road trip 🐪"}
];
function renderReels() {
  $("#reelsGrid").innerHTML = reelsData.map(r => `
    <div class="reel-card">
      <img src="${r.img}" alt="">
      <div class="reel-play">▶</div>
      <div class="reel-overlay">
        <strong>${esc(r.name)}</strong>
        <small>${esc(r.caption)}</small>
      </div>
    </div>`).join("");
}

/* ── FRIENDS ── */
function renderFriendRequests() {
  const badge = $("#reqBadgeText");
  if (badge) badge.textContent = friendRequests.length;
  $("#friendRequests").innerHTML = friendRequests.length
    ? friendRequests.map((p,i) => `
        <div class="friend-card">
          <img src="${p.img}" alt="">
          <strong>${esc(p.name)}</strong>
          <small>${esc(p.bio)}</small>
          <div class="btn-row">
            <button class="btn-accept" data-accept="${i}">✓ Accept</button>
            <button class="btn-decline" data-decline="${i}">✕</button>
          </div>
        </div>`).join("")
    : `<p style="color:var(--muted);font-size:12px;padding:8px 0">No pending requests.</p>`;
}

function renderFriends() {
  const q = ($("#friendSearch")?.value || "").toLowerCase();
  $("#friendsGrid").innerHTML = people.filter(p => p.name.toLowerCase().includes(q)).map(p => `
    <div class="friend-card">
      <img src="${p.img}" alt="">
      <strong>${esc(p.name)}</strong>
      <small>${esc(p.handle)}</small>
      <small style="display:block;margin-bottom:10px">${esc(p.bio)}</small>
      <button data-message="${esc(p.name)}">Message</button>
    </div>`).join("");
}
$("#friendSearch").addEventListener("input", renderFriends);

document.addEventListener("click", e => {
  if (e.target.matches("[data-add]"))    { e.target.textContent = "✓ Added"; e.target.disabled = true; }
  if (e.target.matches("[data-accept]")) {
    const i = Number(e.target.dataset.accept);
    const accepted = friendRequests[i];
    people.push(accepted);
    friendRequests.splice(i, 1);
    notifications.unshift({type:"friend", icon:"♧", title:`You accepted ${accepted.name}'s request`, detail:`You and ${accepted.name} are now friends!`, time:"Just now", unread:false});
    renderFriendRequests(); renderFriends(); updateBadges();
  }
  if (e.target.matches("[data-decline]")) {
    friendRequests.splice(Number(e.target.dataset.decline), 1);
    renderFriendRequests(); updateBadges();
  }
  if (e.target.matches("[data-message]")) {
    navigate("messages");
    let c = conversations.find(x => x.name === e.target.dataset.message);
    if (!c) {
      const p = people.find(x => x.name === e.target.dataset.message);
      c = {id:Date.now(), name:p?.name||e.target.dataset.message, img:p?.img||"https://i.pravatar.cc/100?img=20", isGroup:false, unread:0, messages:[]};
      conversations.push(c);
    }
    renderConversations(); openChat(c.id);
  }
});

/* ── PROFILE ── */
function renderProfile() {
  renderPosts($("#profilePosts"), posts.filter(p => p.handle === "@rahulgupta"));
  $("#profileFriends").innerHTML = people.slice(0,6).map(p => `<img src="${p.img}" title="${p.name}" alt="${p.name}">`).join("");
}

$("#editProfileBtn").onclick = () => {
  $("#editName").value    = $("#profileName").textContent;
  $("#editBio").value     = $("#profileBio").textContent;
  $("#editHandle").value  = $("#profileUsername").textContent;
  $("#editDialog").showModal();
};
$("#editClose").onclick  = () => $("#editDialog").close();
$("#editCancel").onclick = () => $("#editDialog").close();

$("#profileForm").addEventListener("submit", e => {
  e.preventDefault();
  const name   = $("#editName").value.trim();
  const handle = $("#editHandle").value.trim();
  const bio    = $("#editBio").value.trim();
  const site   = $("#editWebsite").value.trim();
  $("#profileName").textContent     = name;
  $("#profileUsername").textContent = handle;
  $("#profileBio").textContent      = bio;
  $("#profileWebsite").textContent  = site;
  $("#sbName").textContent          = handle;
  $("#sbFullName").textContent      = name;
  if ($("#avatarInput").files[0]) {
    const url = URL.createObjectURL($("#avatarInput").files[0]);
    ["profileAvatar","sbAvatar","topAvatar","dlgAvatar"].forEach(id => { const el = $("#"+id); if(el) el.src = url; });
  }
  $("#editDialog").close();
});

/* ── MESSAGES ── */
function renderConversations() {
  $("#conversationItems").innerHTML = conversations.map(c => `
    <div class="conversation ${activeChat===c.id?"selected":""}" data-chat="${c.id}">
      <img src="${c.img}" alt="">
      <div>
        <strong>${esc(c.name)}${c.isGroup?` <span class="group-badge">Group</span>`:""}</strong>
        <small>${esc(c.messages.at(-1)?.text || "Start a conversation")}</small>
      </div>
      ${c.unread ? `<span class="unread">${c.unread}</span>` : ""}
    </div>`).join("");
}

function openChat(id) {
  activeChat = id;
  const c = conversations.find(x => x.id === id);
  c.unread = 0;
  $("#chatEmpty").classList.add("hidden");
  $("#chatActive").classList.remove("hidden");
  $("#chatHeader").innerHTML = `<img src="${c.img}" alt="">${esc(c.name)}${c.isGroup?` <span class="group-badge">Group</span>`:""}`;
  $("#chatMessages").innerHTML = c.messages.map(m => `
    <div>
      ${c.isGroup && !m.mine ? `<div class="bubble-sender">${esc(m.sender)}</div>` : ""}
      <div class="bubble ${m.mine?"mine":""}">${esc(m.text)}</div>
    </div>`).join("");
  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
  renderConversations(); updateBadges();
}

document.addEventListener("click", e => {
  const item = e.target.closest("[data-chat]");
  if (item) openChat(Number(item.dataset.chat));
});

$("#messageForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = $("#messageInput"), v = input.value.trim();
  if (!v || !activeChat) return;
  const convo = conversations.find(c => c.id === activeChat);
  convo.messages.push({text:v, mine:true, sender:"Rahul"});
  input.value = "";
  openChat(activeChat);
  const replies = ["Bilkul! 😊","Got it!","Sounds good 👍","Tell me more!","Haha, nice!","Absolutely!","Main check karta hoon.","Thanks for sharing!"];
  const sender = convo.isGroup ? (convo.members?.[0] || "Someone") : convo.name;
  setTimeout(() => {
    convo.messages.push({text:replies[Math.floor(Math.random()*replies.length)], mine:false, sender});
    convo.unread = 0;
    if (activeChat === convo.id) openChat(activeChat);
    else { convo.unread = 1; renderConversations(); updateBadges(); }
    notifications.unshift({type:"message", icon:"✉", title:`${sender} replied to you`, detail:convo.messages.at(-1).text, time:"Just now", unread:true});
    updateBadges();
  }, 1200);
});

$("#sendMsgBtn").onclick = () => { if (conversations.length) openChat(conversations[0].id); };

$("#newChatBtn").onclick = () => {
  const name = prompt("Enter a friend's name:");
  if (!name) return;
  let c = conversations.find(x => x.name.toLowerCase() === name.toLowerCase());
  if (!c) {
    const p = people.find(x => x.name.toLowerCase() === name.toLowerCase());
    c = {id:Date.now(), name:p?.name||name, img:p?.img||"https://i.pravatar.cc/100?img=20", isGroup:false, unread:0, messages:[]};
    conversations.push(c);
  }
  renderConversations(); openChat(c.id);
};

/* ── GROUP CHAT ── */
$("#newGroupBtn").onclick = () => {
  $("#groupName").value = "";
  $("#groupMemberList").innerHTML = people.map((p,i) => `
    <label class="group-member-item">
      <input type="checkbox" value="${i}">
      <img src="${p.img}" alt="">
      <span>${esc(p.name)}</span>
    </label>`).join("");
  $("#groupDialog").showModal();
};
$("#groupClose").onclick  = () => $("#groupDialog").close();
$("#groupCancel").onclick = () => $("#groupDialog").close();

$("#createGroupBtn").onclick = () => {
  const name = $("#groupName").value.trim();
  if (!name) return alert("Enter a group name.");
  const checked = [...document.querySelectorAll("#groupMemberList input:checked")];
  if (!checked.length) return alert("Select at least one member.");
  const members = checked.map(cb => people[Number(cb.value)].name);
  const c = {id:Date.now(), name, img:people[Number(checked[0].value)].img, isGroup:true, members, unread:0,
    messages:[{text:`Group "${name}" created! Members: ${members.join(", ")}`, mine:false, sender:"Connectly"}]};
  conversations.push(c);
  $("#groupDialog").close();
  renderConversations(); openChat(c.id);
};

/* ── NOTIFICATIONS ── */
let notifFilter = "all";

function renderNotifications() {
  const filtered = notifFilter === "all" ? notifications : notifications.filter(n => n.type === notifFilter);
  $("#notificationList").innerHTML = filtered.length
    ? filtered.map((n) => {
        const idx = notifications.indexOf(n);
        let action = "";
        if (n.type === "friend")  action = `<button class="outline-btn" style="font-size:10px;padding:5px 10px;margin-top:6px" data-notif-nav="friends">View Friends</button>`;
        if (n.type === "message") action = `<button class="outline-btn" style="font-size:10px;padding:5px 10px;margin-top:6px" data-notif-nav="messages">Open Messages</button>`;
        if (n.type === "like" || n.type === "comment") action = `<button class="outline-btn" style="font-size:10px;padding:5px 10px;margin-top:6px" data-notif-nav="home">View Post</button>`;
        return `<div class="notification ${n.unread?"unread":""}" data-notification="${idx}">
          <div class="notification-icon">${n.icon}</div>
          <div>
            <strong>${esc(n.title)}</strong>
            <p>${esc(n.detail)}</p>
            <small>${n.time}</small>
            ${action}
          </div>
        </div>`;
      }).join("")
    : `<p style="padding:20px;color:var(--muted);text-align:center">No notifications here.</p>`;
}

document.querySelectorAll(".notif-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".notif-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    notifFilter = tab.dataset.filter;
    renderNotifications();
  });
});

$("#markReadBtn").onclick = () => { notifications.forEach(n => n.unread = false); renderNotifications(); updateBadges(); };

document.addEventListener("click", e => {
  if (e.target.dataset.notifNav) { navigate(e.target.dataset.notifNav); return; }
  const el = e.target.closest("[data-notification]");
  if (el) { notifications[Number(el.dataset.notification)].unread = false; renderNotifications(); updateBadges(); }
});

/* ── CREATE POST PAGE ── */
$("#createFileInput").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const isImg = file.type.startsWith("image/");
  $("#createMedia").innerHTML = isImg
    ? `<img src="${url}" alt="" style="width:100%;max-height:500px;object-fit:cover">`
    : `<video src="${url}" controls style="width:100%;max-height:500px"></video>`;
  $("#createDrop").classList.add("hidden");
  $("#createPreview").classList.remove("hidden");
});

$("#createDrop").addEventListener("dragover", e => { e.preventDefault(); $("#createDrop").style.borderColor = "var(--purple)"; });
$("#createDrop").addEventListener("dragleave", () => { $("#createDrop").style.borderColor = ""; });
$("#createDrop").addEventListener("drop", e => {
  e.preventDefault();
  const file = e.dataTransfer.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const isImg = file.type.startsWith("image/");
  $("#createMedia").innerHTML = isImg
    ? `<img src="${url}" alt="" style="width:100%;max-height:500px;object-fit:cover">`
    : `<video src="${url}" controls style="width:100%;max-height:500px"></video>`;
  $("#createDrop").classList.add("hidden");
  $("#createPreview").classList.remove("hidden");
});

$("#sharePostBtn").onclick = () => {
  const text = $("#createCaption").value.trim();
  const mediaEl = $("#createMedia").querySelector("img,video");
  if (!mediaEl && !text) return alert("Add a photo/video or write a caption.");
  const post = {id:Date.now(), name:$("#profileName").textContent, handle:"@rahulgupta", img:"https://i.pravatar.cc/100?img=47", time:"Just now", text:text||"New post", likes:0, comments:[], liked:false, shares:0};
  if (mediaEl?.tagName === "IMG")   post.photo = mediaEl.src;
  if (mediaEl?.tagName === "VIDEO") post.video = mediaEl.src;
  posts.unshift(post);
  $("#createCaption").value = "";
  $("#createMedia").innerHTML = "";
  $("#createDrop").classList.remove("hidden");
  $("#createPreview").classList.add("hidden");
  $("#postCount").textContent = posts.filter(p => p.handle === "@rahulgupta").length;
  navigate("home");
};

$("#discardPostBtn").onclick = () => {
  $("#createCaption").value = "";
  $("#createMedia").innerHTML = "";
  $("#createDrop").classList.remove("hidden");
  $("#createPreview").classList.add("hidden");
};

/* ── BADGES ── */
function updateBadges() {
  const unreadNotifs = notifications.filter(n => n.unread).length;
  const unreadMsgs   = conversations.reduce((s,c) => s + (c.unread||0), 0);
  const reqCount     = friendRequests.length;

  const nc = $("#notifCount");
  nc.textContent = unreadNotifs || "";
  nc.style.display = unreadNotifs ? "" : "none";
  const nd = $("#notifDot");
  if (nd) nd.style.display = unreadNotifs ? "" : "none";

  const mc = $("#msgCount");
  mc.textContent = unreadMsgs || "";
  mc.style.display = unreadMsgs ? "" : "none";

  const fc = $("#friendReqCount");
  fc.textContent = reqCount || "";
  fc.style.display = reqCount ? "" : "none";
}

/* ── LOGOUT ── */
$("#logoutBtn").onclick = () => $("#logoutDialog").showModal();

/* ── INIT ── */
renderStories();
renderFeed();
renderSuggestions();
renderProfile();
renderFriends();
renderFriendRequests();
renderConversations();
renderNotifications();
updateBadges();

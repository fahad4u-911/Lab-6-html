function setCookie(name, value, days) {
    var d = new Date()
    d.setTime(d.getTime() + (days*24*60*60*1000))
    var exp = "expires=" + d.toUTCString()
    document.cookie = name + "=" + encodeURIComponent(value) + ";" + exp + ";path=/"
  }
  
  function getCookie(name) {
    var decoded = decodeURIComponent(document.cookie).split(";")
    for (var i = 0; i < decoded.length; i++) {
      var c = decoded[i].trim()
      if (c.indexOf(name + "=") === 0) {
        return c.substring(name.length + 1)
      }
    }
    return ""
  }
  
  function eraseCookie(name) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
  }
  
  var likeBtn = document.getElementById("likeBtn")
  var dislikeBtn = document.getElementById("dislikeBtn")
  var likeCountEl = document.getElementById("likeCount")
  var dislikeCountEl = document.getElementById("dislikeCount")
  var statusMsg = document.getElementById("statusMsg")
  var commentInput = document.getElementById("commentInput")
  var sendCommentBtn = document.getElementById("sendComment")
  var commentsList = document.getElementById("commentsList")
  var resetAllBtn = document.getElementById("resetAll")
  var resetConfirm = document.getElementById("resetConfirm")
  
  var likeCount = 0
  var dislikeCount = 0
  var comments = []
  var userVote = ""
  var userCommented = false
  
  function loadStateFromCookies() {
    var cLike = getCookie("likeCount")
    var cDislike = getCookie("dislikeCount")
    var cVote = getCookie("userVote")
    var cComments = getCookie("commentsList")
    var cUserCommented = getCookie("userCommented")
  
    if (cLike !== "") likeCount = parseInt(cLike)
    if (cDislike !== "") dislikeCount = parseInt(cDislike)
    if (cVote !== "") userVote = cVote
    if (cComments !== "") {
      try {
        comments = JSON.parse(cComments)
        if (!Array.isArray(comments)) comments = []
      } catch(e) {
        comments = []
      }
    }
    if (cUserCommented === "true") userCommented = true
  
    renderCounts()
    renderComments()
    applyVoteLock()
    applyCommentLock()
  }
  
  function renderCounts() {
    likeCountEl.textContent = likeCount
    dislikeCountEl.textContent = dislikeCount
  }
  
  function renderComments() {
    commentsList.innerHTML = ""
    for (var i = 0; i < comments.length; i++) {
      var li = document.createElement("li")
      li.textContent = comments[i]
      commentsList.appendChild(li)
    }
  }
  
  function applyVoteLock() {
    if (userVote === "like" || userVote === "dislike") {
      likeBtn.disabled = true
      dislikeBtn.disabled = true
      if (userVote === "like") {
        statusMsg.textContent = "You liked this."
      } else {
        statusMsg.textContent = "You disliked this."
      }
    } else {
      likeBtn.disabled = false
      dislikeBtn.disabled = false
      statusMsg.textContent = ""
    }
  }
  
  function applyCommentLock() {
    if (userCommented) {
      commentInput.disabled = true
      sendCommentBtn.disabled = true
    } else {
      commentInput.disabled = false
      sendCommentBtn.disabled = false
    }
  }
  
  function saveStateToCookies() {
    setCookie("likeCount", likeCount, 7)
    setCookie("dislikeCount", dislikeCount, 7)
    setCookie("userVote", userVote, 7)
    setCookie("commentsList", JSON.stringify(comments), 7)
    setCookie("userCommented", userCommented ? "true" : "false", 7)
  }
  
  likeBtn.addEventListener("click", function() {
    if (userVote === "" ) {
      userVote = "like"
      likeCount += 1
      renderCounts()
      applyVoteLock()
      saveStateToCookies()
    }
  })
  
  dislikeBtn.addEventListener("click", function() {
    if (userVote === "" ) {
      userVote = "dislike"
      dislikeCount += 1
      renderCounts()
      applyVoteLock()
      saveStateToCookies()
    }
  })
  
  sendCommentBtn.addEventListener("click", function() {
    if (userCommented) return
    var text = commentInput.value.trim()
    if (text.length === 0) return
    comments.push(text)
    userCommented = true
    commentInput.value = ""
    renderComments()
    applyCommentLock()
    saveStateToCookies()
  })
  
  resetAllBtn.addEventListener("click", function() {
    likeCount = 0
    dislikeCount = 0
    comments = []
    userVote = ""
    userCommented = false
    eraseCookie("likeCount")
    eraseCookie("dislikeCount")
    eraseCookie("userVote")
    eraseCookie("commentsList")
    eraseCookie("userCommented")
    renderCounts()
    renderComments()
    applyVoteLock()
    applyCommentLock()
    resetConfirm.textContent = "Data cleared. You can vote again."
    setTimeout(function() {
      resetConfirm.textContent = ""
    }, 3000)
  })
  
  loadStateFromCookies()
  
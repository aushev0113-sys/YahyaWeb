(function () {
  'use strict';

  var CFG = window.YAHYA_SOCIAL_CONFIG || {};
  var LOCAL_KEY = 'yahyaSocialConfig';
  var ACCOUNTS_KEY = 'yahyaSocialAccounts';
  var SHARE_FALLBACK_KEY = 'yahyaCommunityShare';
  var NOTIF_SEEN_KEY = 'yahyaSocialNotifSeen';
  var BOOKMARKS_KEY = 'yahyaSocialBookmarks';
  var PAGE_LIMIT = 20;
  var VIDEO_MAX_SECONDS = 60;
  var VIDEO_MAX_BYTES = 30 * 1024 * 1024;
  var VIDEO_SOURCE_MAX_BYTES = 300 * 1024 * 1024;
  var VOICE_MAX_SECONDS = 60;
  var VOICE_PREFIX = '[[voice]]';
  var EDITED_MARK = '[[edited]]';
  var REACTION_PREFIX = '[[reaction]]';
  var REACTION_EMOJIS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];
  var POLL_MARK = '\n[[poll]]';
  var POLL_VOTE_PREFIX = '[[pollvote]]';
  var STORY_PREFIX = '[[story]]';
  var STORY_TTL_MS = 24 * 60 * 60 * 1000;
  var STORY_DURATION_MS = 5000;
  var STORY_MAX_TEXT = 200;

  var ICON = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.5A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 19 10.5C19 15.7 12 20 12 20Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    heartFilled: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.5A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 19 10.5C19 15.7 12 20 12 20Z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    comment: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v6A2.5 2.5 0 0 1 17 15h-5.6l-3.8 3v-3H7a2.5 2.5 0 0 1-2.5-2.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    repost: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 10.4 5-3.2v9.6l-5-3.2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    image: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8.5" cy="9.5" r="1.5" fill="currentColor"/><path d="m5 17 4.6-4.2 3.2 2.8 2.5-2.2L19.5 17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H11l-4.4 3.4a.6.6 0 0 1-1-.5V16H6.5A2.5 2.5 0 0 1 4 13.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-4.5 16-3.6-6.2L4 12Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3.5" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-3 0h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    micStop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5Z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="5.5" width="3.5" height="13" rx="1.2" fill="currentColor"/><rect x="13.5" y="5.5" width="3.5" height="13" rx="1.2" fill="currentColor"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5h10a1 1 0 0 1 1 1v14l-6-3.6-6 3.6v-14a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    bookmarkFilled: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5h10a1 1 0 0 1 1 1v14l-6-3.6-6 3.6v-14a1 1 0 0 1 1-1Z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>'
  };

  var sb = null;
  var session = null;
  var me = null;
  var config = null;
  var pendingCommunity = null;
  var voiceRecorder = null;
  var voiceStream = null;
  var voiceChunks = [];
  var voiceTimer = null;
  var voiceStartedAt = 0;
  var voiceStartedConv = null;
  var voiceStarting = false;
  var voiceAudio = null;
  var voiceAudioId = null;
  var pendingPostFocus = null;
  var lastPostTapId = null;
  var lastPostTapAt = 0;
  var postEditBusy = false;
  var lpTimer = null;
  var lpMsgId = null;
  var lpX = 0;
  var lpY = 0;
  var reactionBusy = false;
  var mentionTimer = null;
  var mentionSeq = 0;
  var mentionInputId = null;
  var mentionStart = 0;
  var mentionEnd = 0;
  var mentionCache = {};
  var searchTimer = null;
  var pollBusy = false;
  var storyTimer = null;
  var storyDeadline = 0;
  var storyRemaining = STORY_DURATION_MS;
  var storyReplyBusy = false;

  var state = {
    ready: false,
    view: 'setup',
    authMode: 'signin',
    authForm: { email: '', password: '', nick: '', name: '' },
    authBusy: false,
    signupGender: '',
    recoveryMode: false,
    composeText: '',
    composeImage: null,
    composeVideo: null,
    composePoll: null,
    composeBusy: false,
    feed: [],
    feedBusy: false,
    feedLoaded: false,
    feedDone: false,
    stories: [],
    storiesLoaded: false,
    storiesBusy: false,
    storiesSeq: 0,
    storyCreate: null,
    storyText: '',
    storyViewer: null,
    commentsOpen: {},
    comments: {},
    follows: {},
    blocked: {},
    people: [],
    peopleQuery: '',
    peopleBusy: false,
    peopleLoaded: false,
    peopleSeq: 0,
    chats: [],
    chatsBusy: false,
    chatsLoaded: false,
    activeChatId: null,
    chatOther: null,
    messages: [],
    chatSending: false,
    chatTimer: null,
    messagesSig: '',
    reactions: {},
    voiceRecording: false,
    voiceSending: false,
    profilePosts: [],
    profilePostsBusy: false,
    profilePostsLoaded: false,
    profileEdit: false,
    meBusy: false,
    prevView: 'feed',
    user: null,
    userId: null,
    userPosts: [],
    userPostsBusy: false,
    userPostsLoaded: false,
    pickTarget: null,
    addingAccount: false,
    prevAccountId: null,
    followRequests: [],
    myCounts: null,
    userCounts: null,
    notifications: [],
    notificationsLoaded: false,
    notificationsBusy: false,
    notifSeq: 0,
    notifFilter: 'all',
    notifUnread: {},
    bookmarkIds: [],
    bookmarks: [],
    bookmarksLoaded: false,
    bookmarksBusy: false,
    bookmarksQuery: '',
    searchQuery: '',
    searchTab: 'posts',
    searchPosts: [],
    searchPeople: [],
    searchBusy: false,
    searchLoaded: true,
    searchSeq: 0,
    admin: { section: 'reports', loaded: {}, busy: false, reports: [], posts: [], people: [], messages: [] }
  };

  // MARK: - Helpers

  function $(id) {
    return document.getElementById(id);
  }

  function val(id) {
    var el = $(id);
    return el ? el.value : '';
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function newId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'id' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  var toastTimer = null;

  function toast(message) {
    var el = $('socialToast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2600);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function genderLabel(g) {
    return g === 'f' ? 'Женщина' : 'Мужчина';
  }

  function visibilityLabel(v) {
    if (v === 'men') return 'только мужчины';
    if (v === 'women') return 'только женщины';
    if (v === 'followers') return 'только подписчики';
    return 'все';
  }

  function timeAgo(iso) {
    if (!iso) return '';
    var t = new Date(iso).getTime();
    if (!t) return '';
    var diff = Math.max(0, Date.now() - t);
    var m = Math.floor(diff / 60000);
    if (m < 1) return 'только что';
    if (m < 60) return m + ' мин';
    var h = Math.floor(m / 60);
    if (h < 24) return h + ' ч';
    var d = Math.floor(h / 24);
    if (d === 1) return 'вчера';
    if (d < 7) return d + ' дн';
    var date = new Date(t);
    try {
      return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
    } catch (err) {
      return pad2(date.getDate()) + '.' + pad2(date.getMonth() + 1);
    }
  }

  function timeShort(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (!d.getTime()) return '';
    var now = new Date();
    if (d.toDateString() === now.toDateString()) return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1);
  }

  function chatTime(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (!d.getTime()) return '';
    var now = new Date();
    var hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    if (d.toDateString() === now.toDateString()) return hm;
    return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + ' ' + hm;
  }

  function avatarHtml(profile, size) {
    var p = profile || {};
    var cls = 'avatar avatar-' + (size || 'sm') + ' ' + (p.gender === 'f' ? 'avatar-f' : 'avatar-m');
    if (p.avatar_url) {
      return '<span class="' + cls + '"><img src="' + esc(p.avatar_url) + '" alt="" loading="lazy"></span>';
    }
    var letter = String(p.name || p.nick || '?').trim().charAt(0).toUpperCase();
    return '<span class="' + cls + '">' + esc(letter) + '</span>';
  }

  // MARK: - Config

  function currentLocalConfig() {
    try {
      var saved = JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null');
      if (saved && saved.url && saved.key) return saved;
    } catch (err) {}
    return null;
  }

  function readConfig() {
    var url = String(CFG.url || '').trim();
    var key = String(CFG.key || '').trim();
    if (!url || !key) {
      var saved = currentLocalConfig();
      if (saved) { url = String(saved.url).trim(); key = String(saved.key).trim(); }
    }
    if (!url || !key) return null;
    return { url: url.replace(/\/+$/, ''), key: key };
  }

  function saveSetup() {
    var url = val('setupUrl').trim();
    var key = val('setupKey').trim();
    if (!/^https:\/\/\S+$/i.test(url)) {
      toast('Адрес должен начинаться с https://');
      return;
    }
    if (!key) {
      toast('Вставьте anon public key');
      return;
    }
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify({ url: url, key: key }));
    } catch (err) {}
    window.location.reload();
  }

  function copySchema() {
    fetch('supabase/schema.sql').then(function (res) {
      return res.text();
    }).then(function (text) {
      return copyText(text).then(function () {
        toast('SQL скопирован — вставьте его в SQL Editor');
      });
    }).catch(function () {
      toast('Не удалось скопировать');
    });
  }

  // MARK: - Auth

  function authErrorText(error) {
    var msg = error && error.message ? String(error.message) : '';
    var code = error && error.code ? String(error.code) : '';
    if (/invalid login credentials/i.test(msg)) return 'Неверная почта или пароль';
    if (/email not confirmed/i.test(msg)) return 'Почта не подтверждена — проверьте письмо';
    if (/user already registered/i.test(msg)) return 'Эта почта уже зарегистрирована';
    if (/password/i.test(msg) && /(at least|short)/i.test(msg)) return 'Пароль слишком короткий (минимум 6 символов)';
    if (/rate limit|too many/i.test(msg) || code === 'over_email_send_rate_limit') return 'Слишком много попыток. Попробуйте через несколько минут';
    if (/failed to fetch|network/i.test(msg)) return 'Нет связи с сервером';
    return msg || 'Что-то пошло не так';
  }

  function showAuthError(msg) {
    var err = $('authError');
    var info = $('authInfo');
    if (err) { err.textContent = msg; err.hidden = false; }
    if (info) info.hidden = true;
  }

  function showAuthInfo(msg) {
    var err = $('authError');
    var info = $('authInfo');
    if (info) { info.textContent = msg; info.hidden = false; }
    if (err) err.hidden = true;
  }

  function submitAuth() {
    var email = val('authEmail').trim();
    var password = val('authPassword');
    if (!email || !password) {
      showAuthError('Введите почту и пароль');
      return;
    }
    if (state.authBusy) return;
    if (state.authMode === 'signin') {
      state.authBusy = true;
      sb.auth.signInWithPassword({ email: email, password: password }).then(function (res) {
        state.authBusy = false;
        if (res.error) { showAuthError(authErrorText(res.error)); return; }
        if (res.data && res.data.session && !session) startSession(res.data.session);
      }).catch(function () {
        state.authBusy = false;
        showAuthError('Нет связи с сервером');
      });
      return;
    }
    var nick = val('authNick').trim();
    var name = val('authName').trim();
    if (!/^[A-Za-z0-9_.]{1,24}$/.test(nick)) {
      showAuthError('Ник: 1–24 символа, латиница, цифры, _ и .');
      return;
    }
    if (password.length < 6) {
      showAuthError('Пароль должен быть не короче 6 символов');
      return;
    }
    if (!name) {
      showAuthError('Введите имя');
      return;
    }
    if (!state.signupGender) {
      showAuthError('Выберите пол');
      return;
    }
    state.authBusy = true;
    sb.rpc('social_nick_taken', { nick_to_check: nick }).then(function (res) {
      if (res.error) throw res.error;
      if (res.data) {
        state.authBusy = false;
        showAuthError('Этот ник уже занят');
        return null;
      }
      return sb.auth.signUp({
        email: email,
        password: password,
        options: { data: { nick: nick, name: name, gender: state.signupGender } }
      });
    }).then(function (res) {
      if (!res) return;
      state.authBusy = false;
      if (res.error) { showAuthError(authErrorText(res.error)); return; }
      if (res.data && res.data.session) {
        if (!session) startSession(res.data.session);
        return;
      }
      state.authMode = 'signin';
      render();
      showAuthInfo('Аккаунт создан. Подтвердите почту и войдите.');
    }).catch(function (err) {
      state.authBusy = false;
      var msg = err && err.message ? err.message : 'Нет связи с сервером';
      if (/duplicate key/i.test(msg)) showAuthError('Этот ник уже занят');
      else if (/database error/i.test(msg)) showAuthError('Не удалось создать аккаунт. Попробуйте другой ник.');
      else showAuthError(authErrorText(err));
    });
  }

  function forgotPassword() {
    var email = val('authEmail').trim();
    if (!email) {
      showAuthError('Введите почту, на которую зарегистрированы');
      return;
    }
    sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname }).then(function (res) {
      if (res.error) showAuthError(authErrorText(res.error));
      else showAuthInfo('Письмо для смены пароля отправлено на ' + email);
    }).catch(function () {
      showAuthError('Нет связи с сервером');
    });
  }

  function savePassword() {
    var pwd = val('recoverPassword');
    var err = $('recoverError');
    if (pwd.length < 6) {
      if (err) { err.textContent = 'Пароль должен быть не короче 6 символов'; err.hidden = false; }
      return;
    }
    sb.auth.updateUser({ password: pwd }).then(function (res) {
      if (res.error) {
        if (err) { err.textContent = authErrorText(res.error); err.hidden = false; }
        return;
      }
      state.recoveryMode = false;
      toast('Пароль обновлён');
      if (session && !me) {
        startSession(session);
      } else if (!session) {
        sb.auth.getSession().then(function (r) {
          if (r.data && r.data.session) startSession(r.data.session);
          else { state.view = 'auth'; render(); }
        });
      } else {
        render();
      }
    }).catch(function () {
      if (err) { err.textContent = 'Нет связи с сервером'; err.hidden = false; }
    });
  }

  // MARK: - Session

  function loadMe() {
    var uid = session.user.id;
    return sb.from('social_profiles').select('*').eq('id', uid).maybeSingle().then(function (res) {
      if (res.data) { me = res.data; saveAccountSession(session, me); return true; }
      var md = session.user.user_metadata || {};
      var nick = String(md.nick || '').trim() || ('user_' + uid.replace(/-/g, '').slice(0, 8));
      var gender = md.gender === 'f' ? 'f' : 'm';
      return sb.from('social_profiles').insert({
        id: uid,
        nick: nick,
        name: String(md.name || '').slice(0, 60),
        gender: gender
      }).select().single().then(function (ins) {
        if (ins.data) { me = ins.data; saveAccountSession(session, me); return true; }
        toast(ins.error ? ('Не удалось загрузить профиль: ' + ins.error.message) : 'Не удалось загрузить профиль');
        return false;
      });
    }).catch(function () {
      toast('Нет связи с сервером');
      return false;
    });
  }

  function loadFollows() {
    return sb.from('social_follows').select('following_id, status').eq('follower_id', me.id).then(function (res) {
      var next = {};
      (res.data || []).forEach(function (row) { next[row.following_id] = row.status || 'accepted'; });
      state.follows = next;
    }).catch(function () {});
  }

  function loadFollowRequests() {
    if (!me) return Promise.resolve();
    return sb.from('social_follows')
      .select('follower_id, created_at')
      .eq('following_id', me.id)
      .eq('status', 'pending')
      .then(function (res) {
        state.followRequests = res.error ? [] : (res.data || []);
      }).catch(function () {});
  }

  function loadMyCounts() {
    if (!me) return Promise.resolve();
    return sb.rpc('social_follow_counts', { user_id: me.id }).then(function (res) {
      if (!res.error && res.data && res.data[0]) state.myCounts = res.data[0];
    }).catch(function () {});
  }

  function loadUserCounts(userId) {
    sb.rpc('social_follow_counts', { user_id: userId }).then(function (res) {
      if (!res.error && res.data && res.data[0] && state.view === 'user' && state.userId === userId) {
        state.userCounts = res.data[0];
        render();
      }
    }).catch(function () {});
  }

  function loadBlocks() {
    return sb.from('social_blocks').select('blocked_id').eq('blocker_id', me.id).then(function (res) {
      var next = {};
      (res.data || []).forEach(function (row) { next[row.blocked_id] = true; });
      state.blocked = next;
    }).catch(function () {});
  }

  function startSession(sess) {
    if (!sess || !sess.user) return;
    if (session && session.user && session.user.id === sess.user.id && me) {
      session = sess;
      return;
    }
    session = sess;
    state.ready = false;
    state.view = 'feed';
    state.authForm = { email: '', password: '', nick: '', name: '' };
    render();
    loadMe().then(function (ok) {
      state.ready = true;
      if (!ok) { render(); return; }
      state.addingAccount = false;
      state.prevAccountId = null;
      state.bookmarkIds = readBookmarkIds(me.id);
      Promise.all([loadFollows(), loadBlocks(), loadFollowRequests(), loadMyCounts()]).then(function () {
        var applied = applyPendingCommunity();
        render();
        loadFeed(true);
        loadNotifications(false);
        if (applied) {
          toast('Карточка из Яхья добавлена — нажмите «Опубликовать»');
          setTimeout(function () {
            var ta = $('composeText');
            if (ta && ta.scrollIntoView) ta.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }, 60);
        }
      });
    });
  }

  function resetUserState() {
    stopChatPolling();
    state.feed = [];
    state.feedBusy = false;
    state.feedLoaded = false;
    state.feedDone = false;
    state.stories = [];
    state.storiesLoaded = false;
    state.storiesBusy = false;
    state.storiesSeq = 0;
    resetStoryCreate();
    hideStoryViewer();
    storyReplyBusy = false;
    state.commentsOpen = {};
    state.comments = {};
    state.people = [];
    state.peopleQuery = '';
    state.peopleBusy = false;
    state.peopleLoaded = false;
    state.chats = [];
    state.chatsBusy = false;
    state.chatsLoaded = false;
    state.activeChatId = null;
    state.chatOther = null;
    state.messages = [];
    state.messagesSig = '';
    state.reactions = {};
    state.chatSending = false;
    state.profilePosts = [];
    state.profilePostsBusy = false;
    state.profilePostsLoaded = false;
    state.profileEdit = false;
    state.follows = {};
    state.followRequests = [];
    state.myCounts = null;
    state.userCounts = null;
    state.blocked = {};
    state.user = null;
    state.userId = null;
    state.userPosts = [];
    state.userPostsBusy = false;
    state.userPostsLoaded = false;
    state.composeText = '';
    state.composeImage = null;
    state.composeVideo = null;
    state.composePoll = null;
    state.composeBusy = false;
    pollBusy = false;
    state.voiceRecording = false;
    state.voiceSending = false;
    state.notifications = [];
    state.notificationsLoaded = false;
    state.notificationsBusy = false;
    state.notifSeq = 0;
    state.notifFilter = 'all';
    state.notifUnread = {};
    state.bookmarkIds = [];
    mentionCache = {};
    closeMentionSuggest();
    state.bookmarks = [];
    state.bookmarksLoaded = false;
    state.bookmarksBusy = false;
    state.bookmarksQuery = '';
    state.searchQuery = '';
    state.searchTab = 'posts';
    state.searchPosts = [];
    state.searchPeople = [];
    state.searchBusy = false;
    state.searchLoaded = true;
    state.searchSeq = 0;
    if (searchTimer) {
      clearTimeout(searchTimer);
      searchTimer = null;
    }
    pendingPostFocus = null;
    state.prevView = 'feed';
    state.admin = { section: 'reports', loaded: {}, busy: false, reports: [], posts: [], people: [], messages: [] };
  }

  function endSession() {
    resetUserState();
    session = null;
    me = null;
    state.ready = true;
    state.view = 'auth';
    state.authMode = 'signin';
    state.authBusy = false;
    render();
  }

  // MARK: - Несколько аккаунтов на устройстве

  function readAccounts() {
    try {
      var list = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch (err) {
      return [];
    }
  }

  function writeAccounts(list) {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
    } catch (err) {}
  }

  function saveAccountSession(sess, profile) {
    if (!sess || !sess.user) return;
    var list = readAccounts();
    var item = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === sess.user.id) item = list[i];
    }
    if (!item) {
      item = { id: sess.user.id, email: sess.user.email || '', nick: '', name: '', avatar_url: '', gender: 'm' };
      list.push(item);
    }
    item.email = sess.user.email || item.email || '';
    if (sess.access_token && sess.refresh_token) {
      item.session = { access_token: sess.access_token, refresh_token: sess.refresh_token };
    }
    if (profile) {
      item.nick = profile.nick || item.nick;
      item.name = profile.name || item.name;
      item.avatar_url = profile.avatar_url || item.avatar_url;
      item.gender = profile.gender || item.gender;
    }
    writeAccounts(list);
  }

  function findAccount(userId) {
    var list = readAccounts();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === userId) return list[i];
    }
    return null;
  }

  function removeAccount(userId) {
    var list = readAccounts().filter(function (a) { return a.id !== userId; });
    writeAccounts(list);
  }

  function syncAccountProfile() {
    if (session && me) saveAccountSession(session, me);
  }

  function openAccountsSheet() {
    var list = readAccounts();
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      var current = !!(me && a.id === me.id);
      html += '<button type="button" class="account-row' + (current ? ' current' : '') + '" data-act="' + (current ? 'accounts-noop' : 'switch-account') + '" data-id="' + esc(a.id) + '">' +
        avatarHtml({ nick: a.nick, name: a.name, gender: a.gender, avatar_url: a.avatar_url }, 'sm') +
        '<span class="account-text">' +
          '<span class="account-name">' + esc(a.name || a.nick || a.email || 'Аккаунт') + (current ? ' <span class="pill">Этот</span>' : '') + '</span>' +
          '<span class="account-sub">' + esc(a.nick ? '@' + a.nick : (a.email || '')) + '</span>' +
        '</span>' +
        (current ? '<span class="value">✓</span>' : '<span class="value">Войти ›</span>') +
      '</button>';
    }
    html += '<button type="button" class="settings-row" data-act="add-account"><span>Добавить аккаунт</span><span class="value">+</span></button>';
    openSheet('Аккаунты', html);
  }

  function switchAccount(userId, skipSaveCurrent) {
    var acc = findAccount(userId);
    if (!acc || !acc.session) {
      toast('Не удалось переключиться');
      return;
    }
    closeSheet();
    if (me && me.id === userId) return;
    var saveCurrent = function () {
      if (skipSaveCurrent) return Promise.resolve();
      return sb.auth.getSession().then(function (res) {
        var cur = res && res.data ? res.data.session : null;
        if (cur && cur.user && me && cur.user.id === me.id) saveAccountSession(cur, me);
      }).catch(function () {});
    };
    saveCurrent().then(function () {
      state.ready = false;
      state.view = 'feed';
      render();
      return sb.auth.setSession({ access_token: acc.session.access_token, refresh_token: acc.session.refresh_token });
    }).then(function (res) {
      if (!res || res.error || !res.data || !res.data.session) {
        state.ready = true;
        removeAccount(userId);
        resetUserState();
        session = null;
        me = null;
        state.view = 'auth';
        state.authMode = 'signin';
        toast('Сессия аккаунта устарела — войдите в него заново');
        render();
        return;
      }
      saveAccountSession(res.data.session, null);
      resetUserState();
      session = null;
      me = null;
      startSession(res.data.session);
    }).catch(function () {
      state.ready = true;
      toast('Не удалось переключиться');
      render();
    });
  }

  function startAddAccount() {
    closeSheet();
    if (!me) return;
    var prevId = me.id;
    sb.auth.getSession().then(function (res) {
      var cur = res && res.data ? res.data.session : null;
      if (cur && me) saveAccountSession(cur, me);
      state.prevAccountId = prevId;
      state.addingAccount = true;
      // Убираем текущий аккаунт из интерфейса, не завершая его сессию на сервере,
      // чтобы потом можно было вернуться к нему без входа по паролю.
      resetUserState();
      session = null;
      me = null;
      state.ready = true;
      state.view = 'auth';
      state.authMode = 'signin';
      state.authForm = { email: '', password: '', nick: '', name: '' };
      render();
    }).catch(function () {
      state.addingAccount = false;
      toast('Не удалось добавить аккаунт');
    });
  }

  function cancelAddAccount() {
    var backId = state.prevAccountId;
    state.addingAccount = false;
    state.prevAccountId = null;
    if (backId && findAccount(backId)) {
      switchAccount(backId, true);
    } else {
      state.view = 'auth';
      render();
    }
  }

  function logout() {
    stopChatPolling();
    closeSheet();
    state.addingAccount = false;
    state.prevAccountId = null;
    var uid = me ? me.id : null;
    if (uid) removeAccount(uid);
    var list = readAccounts();
    if (list.length) {
      switchAccount(list[0].id, true);
      return;
    }
    sb.auth.signOut({ scope: 'local' }).then(function () {
      endSession();
    }).catch(function () {
      endSession();
    });
  }

  // MARK: - Render

  function closeMentionSuggest() {
    if (mentionTimer) {
      clearTimeout(mentionTimer);
      mentionTimer = null;
    }
    mentionInputId = null;
    var box = $('mentionSuggest');
    if (box) box.hidden = true;
  }

  function render() {
    var root = $('socialView');
    if (!root) return;
    closeMentionSuggest();
    var tabbar = $('socialTabbar');
    var signedIn = !!(session && me && state.ready);
    updateBell(signedIn);
    if (tabbar) tabbar.hidden = !signedIn || state.view === 'chat';
    var activeTab = '';
    if (state.view === 'feed') activeTab = 'feed';
    else if (state.view === 'people') activeTab = 'people';
    else if (state.view === 'chats' || state.view === 'chat') activeTab = 'chats';
    else if (state.view === 'profile' || state.view === 'admin' || state.view === 'settings' || state.view === 'bookmarks') activeTab = 'profile';
    else if (state.view === 'notifications' || state.view === 'search') {
      var pv = state.prevView;
      activeTab = pv === 'people' ? 'people' : (pv === 'chats' || pv === 'chat' ? 'chats' : (pv === 'profile' || pv === 'settings' || pv === 'admin' || pv === 'user' ? 'profile' : 'feed'));
    }
    var tabs = document.querySelectorAll('#socialTabbar .tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', tabs[i].getAttribute('data-soc-tab') === activeTab);
    }
    root.className = 'view social-view' + (state.view === 'chat' ? ' chat-view' : '');
    if (state.view !== 'chat') stopChatPolling();
    if (!state.ready) {
      root.innerHTML = '<div class="social-center"><div class="progress-spinner"></div><p class="hint">Загрузка…</p></div>';
      return;
    }
    if (!config) { renderSetup(root); return; }
    if (state.recoveryMode) { renderRecover(root); return; }
    if (!session || !me) { renderAuth(root); return; }
    if (state.view === 'feed') { renderFeed(root); return; }
    if (state.view === 'people') { renderPeople(root); return; }
    if (state.view === 'chats') { renderChats(root); return; }
    if (state.view === 'chat') { renderChat(root); return; }
    if (state.view === 'profile') { renderProfile(root); return; }
    if (state.view === 'settings') { renderSettingsScreen(root); return; }
    if (state.view === 'bookmarks') { renderBookmarks(root); return; }
    if (state.view === 'user') { renderUser(root); return; }
    if (state.view === 'admin') { renderAdmin(root); return; }
    if (state.view === 'notifications') { renderNotifications(root); return; }
    if (state.view === 'search') { renderSearch(root); return; }
    renderFeed(root);
  }

  function renderSetup(root) {
    var saved = currentLocalConfig() || {};
    root.innerHTML =
      '<div class="social-hero">' +
        '<img class="social-hero-logo" src="assets/logo.png" alt="Яхья">' +
        '<h1>Сообщество Яхьи</h1>' +
        '<p class="hint">Лента, фотографии и личные сообщения. Соцсеть работает на бесплатной базе Supabase — её нужно подключить один раз.</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Как подключить</p>' +
        '<ol class="social-steps">' +
          '<li>Создайте бесплатный проект на <a href="https://supabase.com/dashboard" target="_blank" rel="noopener">supabase.com</a>.</li>' +
          '<li>В проекте откройте <b>SQL Editor → New query</b>, вставьте файл <a href="supabase/schema.sql" target="_blank" rel="noopener">schema.sql</a>, нажмите <b>Run</b>. <button type="button" class="btn small" data-act="copy-schema">Скопировать SQL</button></li>' +
          '<li>В <b>Authentication → Sign In / Providers → Email</b> выключите <b>Confirm email</b>, чтобы регистрация была без письма.</li>' +
          '<li>Нажмите <b>Connect</b> (или <b>Settings → API</b>) и скопируйте <b>Project URL</b> и <b>Publishable key</b> (anon public key).</li>' +
        '</ol>' +
        '<p class="hint">Впишите их в файл <code>data/social-config.js</code> — или в поля ниже, тогда соцсеть откроется на этом устройстве.</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Подключение</p>' +
        '<div class="form-stack">' +
          '<input class="social-input" id="setupUrl" type="url" placeholder="Project URL: https://xxxx.supabase.co" autocomplete="off" autocapitalize="off" value="' + esc(saved.url || '') + '">' +
          '<input class="social-input" id="setupKey" type="text" placeholder="Publishable key (anon)" autocomplete="off" autocapitalize="off" value="' + esc(saved.key || '') + '">' +
          '<button type="button" class="btn gold" data-act="setup-save" style="width:100%">Подключить</button>' +
        '</div>' +
      '</div>';
  }

  function renderAuth(root) {
    var signup = state.authMode === 'signup';
    var f = state.authForm;
    var adding = !!state.addingAccount;
    var html = (adding
        ? '<button type="button" class="back-btn" data-act="cancel-add-account">' + ICON.back + '<span>Назад к аккаунту</span></button>'
        : '') +
      (pendingCommunity && !adding
        ? '<div class="card"><p class="eyebrow">Из Яхья</p><p class="hint" style="padding:0">После входа откроется новая запись с готовой карточкой — останется нажать «Опубликовать».</p></div>'
        : '') +
      '<div class="social-hero">' +
        '<img class="social-hero-logo" src="assets/logo.png" alt="Яхья">' +
        '<h1>' + (adding ? 'Другой аккаунт' : 'Сообщество') + '</h1>' +
        '<p class="hint">Один аккаунт: лента, фотографии, личные сообщения. При регистрации выберите пол — он нужен для настроек видимости и после регистрации не меняется.</p>' +
      '</div>' +
      '<div class="card">' +
        '<div class="segmented social-auth-tabs">' +
          '<button type="button" data-act="auth-mode" data-mode="signin" class="' + (!signup ? 'active' : '') + '">Вход</button>' +
          '<button type="button" data-act="auth-mode" data-mode="signup" class="' + (signup ? 'active' : '') + '">Регистрация</button>' +
        '</div>' +
        '<div class="form-stack social-auth-form">' +
          '<input class="social-input" id="authEmail" type="email" placeholder="Почта" autocomplete="email" autocapitalize="off" inputmode="email" value="' + esc(f.email) + '">' +
          '<input class="social-input" id="authPassword" type="password" placeholder="Пароль" autocomplete="' + (signup ? 'new-password' : 'current-password') + '" value="' + esc(f.password) + '">';
    if (signup) {
      html += '<input class="social-input" id="authNick" type="text" placeholder="Ник (латиница, цифры, _ и .)" autocomplete="username" autocapitalize="off" maxlength="24" value="' + esc(f.nick) + '">' +
        '<input class="social-input" id="authName" type="text" placeholder="Имя" autocomplete="name" maxlength="60" value="' + esc(f.name) + '">' +
        '<p class="eyebrow" style="margin:6px 0 0">Пол</p>' +
        '<div class="segmented social-auth-tabs">' +
          '<button type="button" data-act="pick-gender" data-gender="m" class="' + (state.signupGender === 'm' ? 'active' : '') + '">Мужчина</button>' +
          '<button type="button" data-act="pick-gender" data-gender="f" class="' + (state.signupGender === 'f' ? 'active' : '') + '">Женщина</button>' +
        '</div>' +
        '<p class="hint" style="padding:0">Пол сохраняется в аккаунте и не меняется — так работают настройки видимости.</p>';
    }
    html += '<p class="social-error" id="authError" hidden></p>' +
        '<p class="social-info" id="authInfo" hidden></p>' +
        '<button type="button" class="btn gold" data-act="submit-auth" style="width:100%">' + (signup ? 'Зарегистрироваться' : 'Войти') + '</button>';
    if (!signup) {
      html += '<button type="button" class="link-btn" data-act="forgot">Забыли пароль?</button>';
    }
    html += '</div></div>';
    root.innerHTML = html;
  }

  function renderRecover(root) {
    root.innerHTML =
      '<div class="social-hero">' +
        '<img class="social-hero-logo" src="assets/logo.png" alt="Яхья">' +
        '<h1>Новый пароль</h1>' +
        '<p class="hint">Придумайте новый пароль для входа в сообщество.</p>' +
      '</div>' +
      '<div class="card"><div class="form-stack">' +
        '<input class="social-input" id="recoverPassword" type="password" placeholder="Новый пароль (минимум 6 символов)" autocomplete="new-password">' +
        '<p class="social-error" id="recoverError" hidden></p>' +
        '<button type="button" class="btn gold" data-act="save-password" style="width:100%">Сохранить пароль</button>' +
      '</div></div>';
  }

  // MARK: - Истории

  function storyCaption(raw) {
    var s = String(raw == null ? '' : raw);
    if (s.indexOf(STORY_PREFIX) === 0) return s.slice(STORY_PREFIX.length);
    return s;
  }

  function viewsWord(n) {
    var m10 = n % 10;
    var m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return 'просмотр';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'просмотра';
    return 'просмотров';
  }

  function storyAuthor(profile, fallbackId) {
    var p = profile || {};
    return {
      id: fallbackId || p.id || '',
      nick: p.nick || '',
      name: p.name || '',
      gender: p.gender === 'f' ? 'f' : 'm',
      avatar_url: p.avatar_url || ''
    };
  }

  function storyGroupFor(authorId) {
    for (var i = 0; i < state.stories.length; i++) {
      if (state.stories[i].author && state.stories[i].author.id === authorId) return state.stories[i];
    }
    return null;
  }

  function loadStories() {
    if (!me || state.storiesBusy) return;
    var uid = me.id;
    var seq = ++state.storiesSeq;
    state.storiesBusy = true;
    sb.from('social_follows')
      .select('following_id')
      .eq('follower_id', uid)
      .eq('status', 'accepted')
      .limit(300)
      .then(function (fres) {
        var ids = [uid];
        ((fres && fres.data) || []).forEach(function (f) {
          if (f && f.following_id && ids.indexOf(f.following_id) === -1) ids.push(f.following_id);
        });
        return sb.from('social_posts')
          .select('id, author_id, text, image_url, created_at, social_profiles!social_posts_author_id_fkey(nick, name, gender, avatar_url), social_likes(user_id)')
          .like('text', STORY_PREFIX + '%')
          .in('author_id', ids)
          .gt('created_at', new Date(Date.now() - STORY_TTL_MS).toISOString())
          .order('created_at', { ascending: true });
      }).then(function (res) {
        if (seq !== state.storiesSeq || !me || me.id !== uid) return;
        state.storiesBusy = false;
        state.storiesLoaded = true;
        if (!res || res.error) {
          state.stories = [];
          if (state.view === 'feed') render();
          return;
        }
        var now = Date.now();
        var groupsById = {};
        var order = [];
        (res.data || []).forEach(function (row) {
          if (!row || !row.id || !row.author_id) return;
          var created = new Date(row.created_at).getTime() || 0;
          if (!created || now - created >= STORY_TTL_MS) return;
          var g = groupsById[row.author_id];
          if (!g) {
            var author;
            if (row.author_id === uid) {
              author = storyAuthor(me, uid);
            } else {
              author = storyAuthor(row.social_profiles, row.author_id);
              if (!author.nick && !author.name) {
                var known = findProfile(row.author_id);
                if (known) author = storyAuthor(known, row.author_id);
              }
            }
            g = { author: author, items: [] };
            groupsById[row.author_id] = g;
            order.push(g);
          }
          var viewIds = (row.social_likes || []).map(function (l) { return l && l.user_id; }).filter(function (x) { return !!x; });
          g.items.push({
            id: row.id,
            imageUrl: row.image_url || '',
            caption: storyCaption(row.text),
            createdAt: row.created_at,
            viewIds: viewIds,
            viewedByMe: viewIds.indexOf(uid) !== -1
          });
        });
        var groups = order;
        for (var i = 0; i < groups.length; i++) {
          groups[i].items.sort(function (a, b) {
            return (new Date(a.createdAt).getTime() || 0) - (new Date(b.createdAt).getTime() || 0);
          });
          var latest = 0;
          var unviewed = false;
          for (var j = 0; j < groups[i].items.length; j++) {
            var t = new Date(groups[i].items[j].createdAt).getTime() || 0;
            if (t > latest) latest = t;
            if (!groups[i].items[j].viewedByMe) unviewed = true;
          }
          groups[i].latest = latest;
          groups[i].unviewed = unviewed;
        }
        var mineGroup = groupsById[uid] || null;
        var others = groups.filter(function (g) { return g.author.id !== uid; });
        others.sort(function (a, b) {
          if (a.unviewed !== b.unviewed) return a.unviewed ? -1 : 1;
          return (b.latest || 0) - (a.latest || 0);
        });
        state.stories = mineGroup ? [mineGroup].concat(others) : others;
        if (state.storyViewer && !storyGroupFor(state.storyViewer.groupId)) {
          closeStoryViewer();
          return;
        }
        if (state.view === 'feed') render();
      }).catch(function () {
        if (seq !== state.storiesSeq) return;
        state.storiesBusy = false;
        state.storiesLoaded = true;
        state.stories = [];
        if (state.view === 'feed') render();
      });
  }

  function storyGroupUnviewed(g) {
    if (!g || !g.items) return false;
    for (var i = 0; i < g.items.length; i++) {
      if (!g.items[i].viewedByMe) return true;
    }
    return false;
  }

  function storiesRailHtml() {
    if (!me) return '';
    var mine = storyGroupFor(me.id);
    var html = '<div class="stories-rail" aria-label="Истории">' +
      '<div class="story-item story-mine">' +
        '<div class="story-ring-wrap">' +
          '<button type="button" class="story-ring-btn" data-act="open-story" data-id="' + esc(me.id) + '" aria-label="Моя история">' +
            '<span class="story-ring' + (mine ? ' unseen' : ' empty') + '">' + avatarHtml(me, 'md') + '</span>' +
          '</button>' +
          '<button type="button" class="story-plus" data-act="new-story" aria-label="Добавить историю">+</button>' +
        '</div>' +
        '<span class="story-name">Моя история</span>' +
      '</div>';
    for (var i = 0; i < state.stories.length; i++) {
      var g = state.stories[i];
      if (!g || !g.author || g.author.id === me.id) continue;
      html += '<button type="button" class="story-item" data-act="open-story" data-id="' + esc(g.author.id) + '">' +
        '<span class="story-ring' + (storyGroupUnviewed(g) ? ' unseen' : '') + '">' + avatarHtml(g.author, 'md') + '</span>' +
        '<span class="story-name">' + esc(g.author.name || g.author.nick || 'Пользователь') + '</span>' +
      '</button>';
    }
    return html + '</div>';
  }

  function clearStoryTimer() {
    if (storyTimer) {
      clearTimeout(storyTimer);
      storyTimer = null;
    }
  }

  function scheduleStoryTimer(ms) {
    clearStoryTimer();
    var dur = typeof ms === 'number' && ms > 0 ? ms : STORY_DURATION_MS;
    storyRemaining = dur;
    storyDeadline = Date.now() + dur;
    storyTimer = setTimeout(function () {
      storyTimer = null;
      storyRemaining = STORY_DURATION_MS;
      advanceStory();
    }, dur);
  }

  function pauseStoryTimer() {
    if (!state.storyViewer) return;
    if (storyTimer) {
      clearStoryTimer();
      storyRemaining = Math.max(0, storyDeadline - Date.now());
    }
    var fill = document.querySelector('#storyViewer .story-bar.current .story-bar-fill');
    if (fill) fill.style.animationPlayState = 'paused';
  }

  function resumeStoryTimer() {
    if (!state.storyViewer) return;
    var fill = document.querySelector('#storyViewer .story-bar.current .story-bar-fill');
    if (fill) fill.style.animationPlayState = 'running';
    if (!storyTimer) scheduleStoryTimer(storyRemaining > 0 ? storyRemaining : 200);
  }

  function hideStoryViewer() {
    clearStoryTimer();
    state.storyViewer = null;
    var sv = $('storyViewer');
    if (sv) {
      sv.hidden = true;
      sv.innerHTML = '';
    }
    document.body.classList.remove('story-open');
  }

  function closeStoryViewer() {
    hideStoryViewer();
    if (state.view === 'feed' && me) render();
  }

  function markStoryViewed(group, item) {
    if (!group || !item || !me) return;
    if (group.author && group.author.id === me.id) return;
    if (item.viewedByMe) return;
    item.viewedByMe = true;
    if (!item.viewIds) item.viewIds = [];
    if (item.viewIds.indexOf(me.id) !== -1) return;
    item.viewIds.push(me.id);
    sb.from('social_likes')
      .insert({ post_id: item.id, user_id: me.id })
      .then(function () {}).catch(function () {});
  }

  function renderStoryViewer() {
    var sv = $('storyViewer');
    var v = state.storyViewer;
    if (!sv) return;
    if (!v) {
      hideStoryViewer();
      return;
    }
    var g = storyGroupFor(v.groupId);
    if (!g || !g.items.length) {
      closeStoryViewer();
      return;
    }
    if (v.index < 0) v.index = 0;
    if (v.index >= g.items.length) v.index = g.items.length - 1;
    var item = g.items[v.index];
    var a = g.author || {};
    var mine = a.id === me.id;
    var bars = '';
    for (var i = 0; i < g.items.length; i++) {
      var cls = i < v.index ? ' done' : (i === v.index ? ' current' : '');
      bars += '<span class="story-bar' + cls + '"><span class="story-bar-fill"' +
        (cls === ' current' ? ' style="animation-duration:' + STORY_DURATION_MS + 'ms"' : '') +
        '></span></span>';
    }
    var media = item.imageUrl
      ? '<img class="story-image" src="' + esc(item.imageUrl) + '" alt="">'
      : '<div class="story-text-only"><p class="story-text-card">' + esc(item.caption || '') + '</p></div>';
    var caption = item.imageUrl && item.caption
      ? '<div class="story-caption">' + esc(item.caption) + '</div>'
      : '';
    var footer;
    if (mine) {
      var views = (item.viewIds || []).length;
      footer = '<div class="story-views">' + (views ? (views + ' ' + viewsWord(views)) : 'Пока нет просмотров') + '</div>';
    } else {
      footer = '<div class="story-reply">' +
        '<input class="social-input story-reply-input" id="storyReplyInput" type="text" maxlength="1000" placeholder="Ответить…" autocomplete="off">' +
        '<button type="button" class="btn gold story-reply-send" data-act="send-story-reply" aria-label="Отправить ответ">' + ICON.send + '</button>' +
      '</div>';
    }
    sv.innerHTML = '<div class="story-viewer-panel">' +
      '<div class="story-progress">' + bars + '</div>' +
      '<div class="story-viewer-head">' +
        avatarHtml(a, 'sm') +
        '<span class="story-viewer-meta">' +
          '<span class="story-viewer-name">' + esc(a.name || a.nick || 'Пользователь') + '</span>' +
          '<span class="story-viewer-time">@' + esc(a.nick || '') + ' · ' + esc(timeAgo(item.createdAt)) + '</span>' +
        '</span>' +
        '<button type="button" class="icon-btn plain story-close" data-act="close-story" aria-label="Закрыть">✕</button>' +
      '</div>' +
      '<div class="story-stage">' +
        media + caption +
        '<button type="button" class="story-nav story-nav-prev" data-act="story-prev" aria-label="Предыдущая история"></button>' +
        '<button type="button" class="story-nav story-nav-next" data-act="story-next" aria-label="Следующая история"></button>' +
      '</div>' +
      '<div class="story-viewer-foot">' + footer + '</div>' +
    '</div>';
    sv.hidden = false;
    document.body.classList.add('story-open');
    if (!mine) markStoryViewed(g, item);
    scheduleStoryTimer(STORY_DURATION_MS);
  }

  function openStoryViewer(authorId) {
    if (!me) return;
    var g = storyGroupFor(authorId);
    if (!g || !g.items.length) {
      if (authorId === me.id) { openStoryCreate(); return; }
      toast('История недоступна');
      return;
    }
    var idx = 0;
    if (authorId !== me.id) {
      for (var i = 0; i < g.items.length; i++) {
        if (!g.items[i].viewedByMe) { idx = i; break; }
      }
    }
    state.storyViewer = { groupId: authorId, index: idx };
    renderStoryViewer();
  }

  function advanceStory() {
    var v = state.storyViewer;
    if (!v) return;
    var g = storyGroupFor(v.groupId);
    if (!g) { closeStoryViewer(); return; }
    if (v.index + 1 < g.items.length) {
      v.index++;
      renderStoryViewer();
      return;
    }
    var idx = state.stories.indexOf(g);
    while (idx >= 0 && idx + 1 < state.stories.length) {
      var next = state.stories[idx + 1];
      if (next && next.author && next.items.length) {
        v.groupId = next.author.id;
        v.index = 0;
        renderStoryViewer();
        return;
      }
      idx++;
    }
    closeStoryViewer();
  }

  function prevStory() {
    var v = state.storyViewer;
    if (!v) return;
    var g = storyGroupFor(v.groupId);
    if (!g) return;
    if (v.index > 0) {
      v.index--;
      renderStoryViewer();
      return;
    }
    var idx = state.stories.indexOf(g);
    for (var i = idx - 1; i >= 0; i--) {
      var prev = state.stories[i];
      if (prev && prev.author && prev.items.length) {
        v.groupId = prev.author.id;
        v.index = prev.items.length - 1;
        renderStoryViewer();
        return;
      }
    }
    renderStoryViewer();
  }

  function resetStoryCreate() {
    if (state.storyCreate && state.storyCreate.image && state.storyCreate.image.url) {
      try { URL.revokeObjectURL(state.storyCreate.image.url); } catch (e) {}
    }
    state.storyCreate = null;
    state.storyText = '';
  }

  function openStoryCreate() {
    if (!me) return;
    resetStoryCreate();
    state.storyCreate = { image: null, busy: false };
    renderStoryCreateSheet();
  }

  function renderStoryCreateSheet() {
    if (!state.storyCreate) return;
    var sc = state.storyCreate;
    var html = '<div class="story-create">' +
      (sc.image
        ? '<div class="story-create-preview"><img src="' + esc(sc.image.url) + '" alt="Фото"><button type="button" class="icon-btn plain compose-remove" data-act="remove-story-image" aria-label="Убрать фото">✕</button></div>'
        : '<button type="button" class="story-create-photo" data-act="pick-story-image"><span class="story-create-photo-icon">' + ICON.image + '</span><span>Выбрать фото</span></button>') +
      '<textarea class="social-textarea story-create-text" id="storyText" maxlength="' + STORY_MAX_TEXT + '" placeholder="Текст истории…">' + esc(state.storyText) + '</textarea>' +
      '<p class="hint" style="padding:0">История видна вашим подписчикам и исчезнет через 24 часа.</p>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn gold small" data-act="publish-story"' + (sc.busy ? ' disabled' : '') + '>' + (sc.busy ? 'Публикуем…' : 'Опубликовать') + '</button>' +
        (sc.image ? '<button type="button" class="btn small" data-act="pick-story-image">Другое фото</button>' : '') +
      '</div>' +
    '</div>';
    openSheet('Новая история', html);
  }

  function publishStory() {
    if (!me || !state.storyCreate || state.storyCreate.busy) return;
    var sc = state.storyCreate;
    var text = String(state.storyText || '').trim().slice(0, STORY_MAX_TEXT);
    if (!text && !sc.image) {
      toast('Добавьте фото или текст истории');
      return;
    }
    sc.busy = true;
    renderStoryCreateSheet();
    var chain = Promise.resolve(null);
    if (sc.image && sc.image.blob) {
      chain = chain.then(function () { return uploadImage(sc.image.blob, 'stories'); });
    }
    chain.then(function (imageUrl) {
      return sb.from('social_posts').insert({
        author_id: me.id,
        text: STORY_PREFIX + text,
        image_url: imageUrl || null
      }).select('id').single();
    }).then(function (res) {
      if (!res || res.error) {
        if (state.storyCreate) {
          state.storyCreate.busy = false;
          renderStoryCreateSheet();
        }
        toast('Не удалось опубликовать историю');
        return;
      }
      toast('История опубликована');
      closeSheet();
      state.storiesLoaded = false;
      state.storiesBusy = false;
      loadStories();
      if (state.view === 'feed') render();
    }).catch(function () {
      if (state.storyCreate) {
        state.storyCreate.busy = false;
        renderStoryCreateSheet();
      }
      toast('Не удалось опубликовать историю');
    });
  }

  function ensureConversation(otherId) {
    var pair = conversationPair(me.id, otherId);
    var find = function () {
      return sb.from('social_conversations')
        .select('id')
        .eq('user_a', pair.user_a)
        .eq('user_b', pair.user_b)
        .maybeSingle();
    };
    return find().then(function (res) {
      if (res && res.error) throw res.error;
      if (res && res.data && res.data.id) return res.data.id;
      return sb.from('social_conversations').insert(pair).select('id').single().then(function (ins) {
        if (ins && ins.error) {
          if (/duplicate/i.test(ins.error.message || '')) {
            return find().then(function (again) {
              if (again && again.data && again.data.id) return again.data.id;
              throw ins.error;
            });
          }
          throw ins.error;
        }
        if (!ins || !ins.data) throw new Error('conversation');
        return ins.data.id;
      });
    });
  }

  function sendStoryReply() {
    var v = state.storyViewer;
    if (!v || !me || storyReplyBusy) return;
    var authorId = v.groupId;
    if (!authorId || authorId === me.id) return;
    var input = $('storyReplyInput');
    var text = input ? String(input.value || '').trim() : '';
    if (!text) return;
    storyReplyBusy = true;
    ensureConversation(authorId).then(function (convId) {
      return sb.from('social_messages').insert({
        conversation_id: convId,
        sender_id: me.id,
        text: ('Ответ на историю: ' + text).slice(0, 4000)
      });
    }).then(function (res) {
      storyReplyBusy = false;
      if (res && res.error) {
        var em = res.error.message || '';
        toast(/row-level security/i.test(em) ? 'Пользователь ограничил личные сообщения' : 'Не удалось отправить ответ');
        return;
      }
      var inp = $('storyReplyInput');
      if (inp) {
        inp.value = '';
        try { inp.blur(); } catch (e) {}
      }
      toast('Ответ отправлен');
    }).catch(function (err) {
      storyReplyBusy = false;
      var msg = err && err.message ? err.message : '';
      if (/row-level security/i.test(msg)) toast('Пользователь ограничил личные сообщения');
      else toast('Не удалось отправить ответ');
    });
  }

  function renderFeed(root) {
    var composer = '<div class="card social-composer">' +
        '<p class="eyebrow">Новая запись</p>' +
        '<textarea class="social-textarea" id="composeText" placeholder="Чем поделитесь?" maxlength="4000">' + esc(state.composeText) + '</textarea>' +
        (state.composeImage
          ? '<div class="compose-photo"><img src="' + esc(state.composeImage.url) + '" alt="Фото"><button type="button" class="icon-btn plain compose-remove" data-act="remove-compose-image" aria-label="Убрать фото">✕</button></div>'
          : '') +
        (state.composeVideo
          ? '<div class="compose-photo compose-video"><video class="compose-video-el" src="' + esc(state.composeVideo.url) + '" controls playsinline preload="metadata"></video><button type="button" class="icon-btn plain compose-remove" data-act="remove-compose-video" aria-label="Убрать видео">✕</button></div>'
          : '') +
        pollComposerHtml() +
        '<div class="compose-row">' +
          '<button type="button" class="btn small" data-act="pick-compose-image">' + ICON.image + '<span>Фото</span></button>' +
          '<button type="button" class="btn small" data-act="pick-compose-video">' + ICON.video + '<span>Видео</span></button>' +
          '<button type="button" class="btn small' + (state.composePoll ? ' active' : '') + '" data-act="open-poll">Опрос</button>' +
          '<span class="hint compose-vis">Видно: ' + esc(visibilityLabel(me.visibility)) + '</span>' +
          '<button type="button" class="btn gold small" data-act="publish"' + (state.composeBusy ? ' disabled' : '') + '>' + (state.composeBusy ? 'Публикуем…' : 'Опубликовать') + '</button>' +
        '</div>' +
      '</div>';
    var list = '';
    if (!state.feed.length) {
      list = '<div class="social-empty"><p class="hint">' + (state.feedBusy ? 'Загружаем ленту…' : 'Пока нет записей. Напишите первую!') + '</p></div>';
    } else {
      for (var i = 0; i < state.feed.length; i++) list += postCard(state.feed[i]);
      if (!state.feedDone) {
        list += '<button type="button" class="btn more-btn" data-act="load-more"' + (state.feedBusy ? ' disabled' : '') + '>' + (state.feedBusy ? 'Загрузка…' : 'Показать ещё') + '</button>';
      }
    }
    root.innerHTML = storiesRailHtml() + composer + '<div class="social-list">' + list + '</div>';
    if (!state.storiesLoaded && !state.storiesBusy) loadStories();
    if (pendingPostFocus) {
      var focusId = pendingPostFocus;
      var focusCard = root.querySelector('[data-post="' + focusId + '"]');
      if (focusCard) {
        pendingPostFocus = null;
        setTimeout(function () {
          if (focusCard.scrollIntoView) focusCard.scrollIntoView({ block: 'center', behavior: 'smooth' });
          focusCard.classList.add('post-focus');
          setTimeout(function () { focusCard.classList.remove('post-focus'); }, 2400);
        }, 80);
      }
    }
    if (!state.feedLoaded && !state.feedBusy) loadFeed(true);
  }

  function pollComposerHtml() {
    var poll = state.composePoll;
    if (!poll) return '';
    var html = '<div class="poll-editor">' +
      '<div class="poll-editor-head">' +
        '<span class="eyebrow" style="margin:0">Опрос</span>' +
        '<button type="button" class="link-btn small" data-act="remove-poll">Убрать</button>' +
      '</div>' +
      '<input class="social-input" id="pollQuestion" type="text" maxlength="200" placeholder="Вопрос опроса" autocomplete="off" value="' + esc(poll.q) + '">';
    for (var i = 0; i < poll.options.length; i++) {
      html += '<div class="poll-option-row">' +
        '<input class="social-input" id="pollOption-' + i + '" type="text" maxlength="100" placeholder="Вариант ' + (i + 1) + '" autocomplete="off" value="' + esc(poll.options[i]) + '">' +
        (poll.options.length > 2
          ? '<button type="button" class="icon-btn plain" data-act="remove-poll-option" data-v="' + i + '" aria-label="Убрать вариант">✕</button>'
          : '') +
      '</div>';
    }
    if (poll.options.length < 4) {
      html += '<button type="button" class="btn small" data-act="add-poll-option">+ Добавить вариант</button>';
    }
    html += '</div>';
    return html;
  }

  function isVideoUrl(url) {
    return /\.(mp4|mov|m4v|webm|3gp)(\?|#|$)/i.test(String(url || ''));
  }

  function mediaHtml(post) {
    if (post.videoUrl) {
      return '<div class="post-video-wrap">' +
        '<video class="post-video" src="' + esc(post.videoUrl) + '" playsinline preload="metadata" controls></video>' +
        '<button type="button" class="post-video-play" data-act="play-video" aria-label="Воспроизвести">▶</button>' +
      '</div>';
    }
    if (post.imageUrl) {
      return '<img class="post-image" src="' + esc(post.imageUrl) + '" alt="Фото" loading="lazy">';
    }
    return '';
  }

  function votesWord(n) {
    var m10 = n % 10;
    var m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return 'голос';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'голоса';
    return 'голосов';
  }

  function pollHtml(post) {
    var poll = post && post.poll;
    if (!poll) return '';
    var options = poll.options || [];
    var votes = post.pollVotes || [];
    var total = 0;
    for (var v = 0; v < options.length; v++) total += votes[v] || 0;
    var myVote = typeof post.pollMyVote === 'number' ? post.pollMyVote : -1;
    var voted = myVote >= 0;
    var html = '<div class="poll-box" data-poll="' + esc(post.id) + '">' +
      '<div class="poll-question">' + esc(poll.question) + '</div>';
    for (var i = 0; i < options.length; i++) {
      var count = votes[i] || 0;
      var pct = total > 0 ? Math.round(count * 100 / total) : 0;
      if (voted) {
        html += '<button type="button" class="poll-option poll-result' + (i === myVote ? ' mine' : '') + '" data-act="poll-vote" data-post="' + esc(post.id) + '" data-v="' + i + '">' +
          '<span class="poll-fill" style="width:' + pct + '%"></span>' +
          '<span class="poll-label">' + esc(options[i]) + '</span>' +
          '<span class="poll-pct">' + pct + '%</span>' +
        '</button>';
      } else {
        html += '<button type="button" class="poll-option" data-act="poll-vote" data-post="' + esc(post.id) + '" data-v="' + i + '">' +
          '<span class="poll-radio"></span>' +
          '<span class="poll-label">' + esc(options[i]) + '</span>' +
        '</button>';
      }
    }
    html += '<div class="poll-foot">' + (voted ? (total + ' ' + votesWord(total)) : 'Нажмите на вариант ответа') + '</div>';
    html += '</div>';
    return html;
  }

  function postCard(post) {
    var isRepost = !!post.repostOf;
    var liked = post.likeIds.indexOf(me.id) !== -1;
    var mine = post.authorId === me.id;
    var commentsOpen = !!state.commentsOpen[post.id];
    var comments = state.comments[post.id] || [];
    var commentsHtml = '';
    if (commentsOpen) {
      commentsHtml = '<div class="post-comments">';
      for (var i = 0; i < comments.length; i++) {
        var c = comments[i];
        commentsHtml += '<div class="comment-row">' +
          '<div class="comment-head">' +
            '<span class="comment-name">' + esc(c.author.name || c.author.nick) + '</span>' +
            '<span class="comment-time">' + esc(timeAgo(c.createdAt)) + '</span>' +
            ((c.authorId === me.id || mine || isStaff())
              ? '<button type="button" class="link-btn small" data-act="delete-comment" data-id="' + esc(c.id) + '" data-post="' + esc(post.id) + '">Убрать</button>'
              : '') +
          '</div>' +
          '<div class="comment-text">' + linkifyMentions(c.text) + '</div>' +
        '</div>';
      }
      if (!comments.length) commentsHtml += '<p class="hint">Комментариев пока нет.</p>';
      commentsHtml += '<div class="comment-input-row">' +
        '<input class="social-input comment-input" id="commentInput-' + esc(post.id) + '" data-post="' + esc(post.id) + '" type="text" placeholder="Комментарий…" maxlength="1000">' +
        '<button type="button" class="btn gold small" data-act="send-comment" data-id="' + esc(post.id) + '">Отправить</button>' +
      '</div></div>';
    }
    var contentHtml = '';
    var pollContent = pollHtml(post);
    if (isRepost) {
      var ra = post.repostAuthor;
      contentHtml = '<p class="repost-label">Репост</p>' +
        '<div class="repost-quote">' +
          (ra
            ? '<div class="post-head">' +
                '<button type="button" class="post-author" data-act="open-user" data-id="' + esc(ra.id) + '">' +
                  avatarHtml(ra, 'sm') +
                  '<span class="post-author-text">' +
                    '<span class="post-name">' + esc(ra.name || ra.nick) + '</span>' +
                    '<span class="post-nick">@' + esc(ra.nick) + '</span>' +
                  '</span>' +
                '</button>' +
              '</div>'
            : '') +
          (post.text ? '<p class="post-text">' + linkifyMentions(post.text) + '</p>' : '') +
          pollContent +
          mediaHtml(post) +
        '</div>';
    } else {
      contentHtml = (post.text ? '<p class="post-text">' + linkifyMentions(post.text) + '</p>' : '') +
        pollContent +
        mediaHtml(post);
    }
    var repostTarget = isRepost ? post.repostOf : post.id;
    var bookmarked = isBookmarked(post.id);
    return '<article class="card post-card" data-post="' + esc(post.id) + '">' +
      '<div class="post-head">' +
        '<button type="button" class="post-author" data-act="open-user" data-id="' + esc(post.author.id) + '">' +
          avatarHtml(post.author, 'sm') +
          '<span class="post-author-text">' +
            '<span class="post-name">' + esc(post.author.name || post.author.nick) + '</span>' +
            '<span class="post-nick">@' + esc(post.author.nick) + ' · ' + esc(timeAgo(post.createdAt)) + (post.edited ? ' · изменено' : '') + '</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="icon-btn plain post-menu" data-act="post-menu" data-id="' + esc(post.id) + '" aria-label="Действия">⋯</button>' +
      '</div>' +
      contentHtml +
      '<div class="post-actions">' +
        '<button type="button" class="post-action' + (liked ? ' liked' : '') + '" data-act="like" data-id="' + esc(post.id) + '" aria-label="Нравится">' + (liked ? ICON.heartFilled : ICON.heart) + '<span>' + (post.likeIds.length ? post.likeIds.length : '') + '</span></button>' +
        '<button type="button" class="post-action" data-act="comments" data-id="' + esc(post.id) + '" aria-label="Комментарии">' + ICON.comment + '<span>' + (post.commentsCount ? post.commentsCount : '') + '</span></button>' +
        (!mine && repostTarget
          ? '<button type="button" class="post-action" data-act="repost" data-id="' + esc(repostTarget) + '" aria-label="Репост">' + ICON.repost + '</button>'
          : '') +
        '<button type="button" class="post-action bookmark-btn' + (bookmarked ? ' saved' : '') + '" data-act="bookmark" data-id="' + esc(post.id) + '" aria-label="' + (bookmarked ? 'Убрать из закладок' : 'В закладки') + '">' + (bookmarked ? ICON.bookmarkFilled : ICON.bookmark) + '</button>' +
      '</div>' +
      commentsHtml +
    '</article>';
  }

  function renderPeople(root) {
    root.innerHTML =
      '<div class="view-head"><h1>Люди</h1></div>' +
      '<input class="social-input" id="peopleSearch" type="search" placeholder="Поиск по имени или нику" autocomplete="off" value="' + esc(state.peopleQuery) + '">' +
      '<div class="social-list" id="peopleList">' + peopleRowsHtml() + '</div>';
    if (!state.peopleLoaded && !state.peopleBusy) loadPeople();
  }

  function peopleRowsHtml() {
    if (!state.people.length) {
      return '<div class="social-empty"><p class="hint">' + (state.peopleBusy ? 'Загружаем…' : (state.peopleQuery ? 'Никого не нашли' : 'Пока никого нет')) + '</p></div>';
    }
    var html = '';
    for (var i = 0; i < state.people.length; i++) html += personRow(state.people[i]);
    return html;
  }

  function personRow(p) {
    var followState = state.follows[p.id] || '';
    var self = p.id === me.id;
    var followLabel = followState === 'accepted' ? 'Вы подписаны' : (followState === 'pending' ? 'Заявка отправлена' : 'Подписаться');
    return '<div class="card person-card">' +
      '<button type="button" class="person-open" data-act="open-user" data-id="' + esc(p.id) + '">' +
        avatarHtml(p, 'md') +
        '<span class="person-text">' +
          '<span class="person-name">' + esc(p.name || p.nick) + '</span>' +
          '<span class="person-sub">@' + esc(p.nick) + (p.city ? ' · ' + esc(p.city) : '') + '</span>' +
          '<span class="person-sub">' + esc(genderLabel(p.gender)) + '</span>' +
        '</span>' +
      '</button>' +
      (!self
        ? '<button type="button" class="btn small' + (followState ? '' : ' gold') + '" data-act="follow" data-id="' + esc(p.id) + '">' + followLabel + '</button>'
        : '') +
    '</div>';
  }

  function isStaff() {
    return !!(me && (me.is_admin || me.is_moderator));
  }

  function renderProfile(root) {
    var postsHtml = '';
    if (state.profilePosts.length) {
      for (var i = 0; i < state.profilePosts.length; i++) postsHtml += postCard(state.profilePosts[i]);
    } else {
      postsHtml = '<div class="social-empty"><p class="hint">' + (state.profilePostsBusy ? 'Загружаем записи…' : 'У вас пока нет записей') + '</p></div>';
    }
    root.innerHTML =
      '<div class="profile-topline">' +
        '<span class="profile-username">@' + esc(me.nick) + '</span>' +
        '<button type="button" class="icon-btn plain settings-menu-btn" data-act="open-settings" aria-label="Настройки">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16M4 15h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="card profile-card">' +
        '<div class="profile-top">' +
          '<button type="button" class="avatar-btn" data-act="pick-avatar" aria-label="Сменить фото">' + avatarHtml(me, 'lg') + '</button>' +
          '<div class="profile-names">' +
            '<h1 class="profile-name">' + esc(me.name || me.nick) + '</h1>' +
            '<p class="profile-nick">@' + esc(me.nick) + '</p>' +
            '<div class="profile-pills">' +
              '<span class="pill">' + esc(genderLabel(me.gender)) + '</span>' +
              (me.city ? '<span class="pill">' + esc(me.city) + '</span>' : '') +
              (me.is_private ? '<span class="pill">Закрытый профиль</span>' : '') +
              (me.is_admin ? '<span class="pill pill-admin">Администратор</span>' : '') +
              (me.is_moderator && !me.is_admin ? '<span class="pill pill-mod">Модератор</span>' : '') +
            '</div>' +
            '<p class="profile-counts">Подписчики: ' + (state.myCounts ? state.myCounts.followers_count : 0) + ' · Подписки: ' + (state.myCounts ? state.myCounts.following_count : 0) + '</p>' +
          '</div>' +
        '</div>' +
        (me.bio ? '<p class="post-text profile-bio">' + esc(me.bio) + '</p>' : '') +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" data-act="edit-profile">Редактировать профиль</button>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Мои записи</p>' +
        '<div class="social-list">' + postsHtml + '</div>' +
      '</div>';
    if (!state.profilePostsLoaded && !state.profilePostsBusy) loadProfilePosts();
  }

  function renderSettingsScreen(root) {
    var edit = state.profileEdit;
    var visItems = [
      { v: 'all', t: 'Все', d: 'Записи видят все пользователи' },
      { v: 'men', t: 'Только мужчины', d: 'Записи видят только мужчины' },
      { v: 'women', t: 'Только женщины', d: 'Записи видят только женщины' },
      { v: 'followers', t: 'Только подписчики', d: 'Записи видят только те, кто на вас подписан' }
    ];
    var dmItems = [
      { v: 'all', t: 'Все', d: 'Писать может любой пользователь' },
      { v: 'same', t: 'Только своего пола', d: 'Писать могут только пользователи того же пола' },
      { v: 'followers', t: 'Только подписчики', d: 'Писать могут только подписчики' },
      { v: 'none', t: 'Никто', d: 'Личные сообщения отключены' }
    ];
    var editHtml = '';
    if (edit) {
      editHtml = '<div class="form-stack profile-edit">' +
        '<label class="social-label">Имя<input class="social-input" id="profileName" type="text" maxlength="60" value="' + esc(me.name) + '"></label>' +
        '<label class="social-label">Город<input class="social-input" id="profileCity" type="text" maxlength="60" value="' + esc(me.city) + '"></label>' +
        '<label class="social-label">О себе<textarea class="social-textarea" id="profileBio" maxlength="400">' + esc(me.bio) + '</textarea></label>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn gold small" data-act="save-profile">Сохранить</button>' +
          '<button type="button" class="btn small" data-act="cancel-edit-profile">Отмена</button>' +
        '</div>' +
      '</div>';
    }
    var blockedCount = Object.keys(state.blocked).length;
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" data-act="settings-back" aria-label="Назад">' + ICON.back + '</button>' +
        '<h1>Настройки</h1>' +
      '</div>' +
      '<div class="card profile-card">' +
        '<div class="profile-top">' +
          '<button type="button" class="avatar-btn" data-act="pick-avatar" aria-label="Сменить фото">' + avatarHtml(me, 'lg') + '</button>' +
          '<div class="profile-names">' +
            '<h1 class="profile-name">' + esc(me.name || me.nick) + '</h1>' +
            '<p class="profile-nick">@' + esc(me.nick) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" data-act="' + (edit ? 'cancel-edit-profile' : 'edit-profile') + '">' + (edit ? 'Закрыть' : 'Редактировать') + '</button>' +
        '</div>' +
        editHtml +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Кто видит мои записи</p>' +
        '<div class="settings-group">' +
          radioRows('visibility', me.visibility, visItems) +
          '<div class="settings-row">' +
            '<span>Закрытый профиль</span>' +
            '<button type="button" class="switch' + (me.is_private ? ' on' : '') + '" data-act="toggle-private" aria-label="Закрытый профиль"></button>' +
          '</div>' +
        '</div>' +
        '<p class="hint" style="margin-top:8px">' + (me.is_private
          ? 'Записи видят только подтверждённые подписчики. Новые подписчики появляются после вашего подтверждения.'
          : 'Профиль открыт: записи видят все (с учётом видимости выше). Включите закрытый профиль, чтобы подтверждать новых подписчиков.') + '</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Кто может писать мне</p>' +
        '<div class="settings-group">' + radioRows('dm', me.dm_policy, dmItems) + '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Ещё</p>' +
        '<div class="settings-group">' +
          '<button type="button" class="settings-row" data-act="open-bookmarks"><span>Закладки</span><span class="value">' + state.bookmarkIds.length + ' ›</span></button>' +
          (isStaff() ? '<button type="button" class="settings-row" data-act="admin"><span>' + (me.is_admin ? 'Админ-панель' : 'Модерация') + '</span><span class="value">›</span></button>' : '') +
          (state.followRequests.length ? '<button type="button" class="settings-row" data-act="follow-requests"><span>Заявки на подписку</span><span class="value">' + state.followRequests.length + ' ›</span></button>' : '') +
          '<button type="button" class="settings-row" data-act="accounts"><span>Аккаунты</span><span class="value">' + readAccounts().length + ' ›</span></button>' +
          '<button type="button" class="settings-row" data-act="rules"><span>Правила сообщества</span><span class="value">›</span></button>' +
          (blockedCount ? '<button type="button" class="settings-row" data-act="blocked-list"><span>Заблокированные</span><span class="value">' + blockedCount + ' ›</span></button>' : '') +
          '<button type="button" class="settings-row" data-act="logout"><span>Выйти</span><span class="value">›</span></button>' +
        '</div>' +
      '</div>';
  }

  function radioRows(act, current, items) {
    var html = '';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var sel = it.v === current;
      html += '<button type="button" class="radio-row' + (sel ? ' selected' : '') + '" data-act="' + act + '" data-v="' + esc(it.v) + '">' +
        '<span class="radio-text"><span>' + esc(it.t) + '</span><span class="radio-desc">' + esc(it.d) + '</span></span>' +
        (sel ? '<span>✓</span>' : '') +
      '</button>';
    }
    return html;
  }

  function canViewUser(user) {
    if (!user) return false;
    if (user.is_private && state.follows[user.id] !== 'accepted') return false;
    if (user.visibility === 'all') return true;
    if (user.visibility === 'men') return me.gender === 'm';
    if (user.visibility === 'women') return me.gender === 'f';
    if (user.visibility === 'followers') return !!state.follows[user.id];
    return true;
  }

  function visibilityHintFor(user) {
    if (user.is_private) {
      return state.follows[user.id] === 'pending'
        ? 'Заявка на подписку отправлена — записи откроются после подтверждения'
        : 'Закрытый профиль — подпишитесь, чтобы видеть записи';
    }
    if (user.visibility === 'men') return 'Записи видны только мужчинам';
    if (user.visibility === 'women') return 'Записи видны только женщинам';
    if (user.visibility === 'followers') return 'Записи видны только подписчикам';
    return 'Записей пока нет';
  }

  function dmAllowed(u) {
    if (!u || !me || u.id === me.id) return false;
    if (state.blocked[u.id]) return false;
    if (u.dm_policy === 'none') return false;
    if (u.dm_policy === 'same') return u.gender === me.gender;
    if (u.dm_policy === 'followers') return state.follows[u.id] === 'accepted';
    return true;
  }

  function dmHint(u) {
    if (!u) return '';
    if (u.dm_policy === 'none') return 'Пользователь отключил личные сообщения';
    if (u.dm_policy === 'same') return 'Пишут только пользователи того же пола';
    if (u.dm_policy === 'followers') return 'Написать можно после подписки на пользователя';
    return '';
  }

  function renderUser(root) {
    var u = state.user;
    if (!u) {
      root.innerHTML = '<div class="social-center"><div class="progress-spinner"></div></div>';
      return;
    }
    var followState = state.follows[u.id] || '';
    var followLabel = followState === 'accepted' ? 'Вы подписаны' : (followState === 'pending' ? 'Заявка отправлена' : 'Подписаться');
    var blocked = !!state.blocked[u.id];
    var allowed = dmAllowed(u);
    var canView = canViewUser(u);
    var postsHtml = '';
    if (canView && state.userPosts.length) {
      for (var i = 0; i < state.userPosts.length; i++) postsHtml += postCard(state.userPosts[i]);
    } else if (state.userPostsBusy) {
      postsHtml = '<div class="social-empty"><p class="hint">Загружаем записи…</p></div>';
    } else {
      postsHtml = '<div class="social-empty"><p class="hint">' + esc(canView ? 'Записей пока нет' : visibilityHintFor(u)) + '</p></div>';
    }
    root.innerHTML =
      '<button type="button" class="back-btn" data-act="back-user">' + ICON.back + '<span>Назад</span></button>' +
      '<div class="card profile-card">' +
        '<div class="profile-top">' +
          avatarHtml(u, 'lg') +
          '<div class="profile-names">' +
            '<h1 class="profile-name">' + esc(u.name || u.nick) + '</h1>' +
            '<p class="profile-nick">@' + esc(u.nick) + '</p>' +
            '<div class="profile-pills">' +
              '<span class="pill">' + esc(genderLabel(u.gender)) + '</span>' +
              (u.city ? '<span class="pill">' + esc(u.city) + '</span>' : '') +
              (u.is_private ? '<span class="pill">Закрытый профиль</span>' : '') +
              (u.is_admin ? '<span class="pill pill-admin">Администратор</span>' : '') +
              (u.is_moderator && !u.is_admin ? '<span class="pill pill-mod">Модератор</span>' : '') +
            '</div>' +
            '<p class="profile-counts">Подписчики: ' + (state.userCounts ? state.userCounts.followers_count : 0) + ' · Подписки: ' + (state.userCounts ? state.userCounts.following_count : 0) + '</p>' +
          '</div>' +
        '</div>' +
        (u.bio ? '<p class="post-text profile-bio">' + esc(u.bio) + '</p>' : '') +
        '<div class="card-actions">' +
          '<button type="button" class="btn small' + (followState ? '' : ' gold') + '" data-act="follow" data-id="' + esc(u.id) + '">' + followLabel + '</button>' +
          (!blocked ? '<button type="button" class="btn small" data-act="open-chat-user" data-id="' + esc(u.id) + '"' + (allowed ? '' : ' disabled') + '>' + ICON.chat + '<span>Написать</span></button>' : '') +
          '<button type="button" class="btn small" data-act="user-menu" data-id="' + esc(u.id) + '">⋯</button>' +
        '</div>' +
        (blocked
          ? '<p class="hint">Пользователь заблокирован — его записи и сообщения скрыты.</p>'
          : (!allowed ? '<p class="hint">' + esc(dmHint(u)) + '</p>' : '')) +
      '</div>' +
      '<div class="social-list">' + postsHtml + '</div>';
    if (state.user && !state.userPostsLoaded && !state.userPostsBusy) {
      if (!canView) state.userPostsLoaded = true;
      else loadUserPosts();
    }
  }

  function renderChats(root) {
    var rows = '';
    if (!state.chats.length) {
      rows = '<div class="social-empty"><p class="hint">' + (state.chatsBusy ? 'Загружаем…' : 'Пока нет сообщений. Напишите кому-нибудь из раздела «Люди».') + '</p></div>';
    } else {
      for (var i = 0; i < state.chats.length; i++) rows += chatRow(state.chats[i]);
    }
    root.innerHTML = '<div class="view-head"><h1>Сообщения</h1></div><div class="social-list">' + rows + '</div>';
    if (!state.chatsLoaded && !state.chatsBusy) loadChats();
  }

  function chatRow(c) {
    var o = c.other || {};
    var preview = c.last ? ((c.last.sender_id === me.id ? 'Вы: ' : '') + messagePreview(c.last.text)) : 'Нет сообщений';
    return '<button type="button" class="card chat-row" data-act="open-chat" data-id="' + esc(c.id) + '">' +
      avatarHtml(o, 'md') +
      '<span class="chat-row-text">' +
        '<span class="chat-row-name">' + esc(o.name || o.nick || 'Пользователь') + '</span>' +
        '<span class="chat-row-preview">' + esc(preview) + '</span>' +
      '</span>' +
      '<span class="chat-row-meta">' +
        '<span class="chat-row-time">' + esc(c.last ? timeShort(c.last.created_at) : '') + '</span>' +
        (c.unread ? '<span class="unread-badge">' + c.unread + '</span>' : '') +
      '</span>' +
    '</button>';
  }

  function renderChat(root) {
    var o = state.chatOther;
    if (!o) {
      state.view = 'chats';
      renderChats(root);
      return;
    }
    var allowed = dmAllowed(o);
    root.innerHTML =
      '<div class="chat-head">' +
        '<button type="button" class="icon-btn plain" data-act="back-chats" aria-label="Назад">' + ICON.back + '</button>' +
        '<button type="button" class="chat-peer" data-act="open-user" data-id="' + esc(o.id) + '">' +
          avatarHtml(o, 'sm') +
          '<span class="chat-peer-text">' +
            '<span class="chat-peer-name">' + esc(o.name || o.nick || 'Пользователь') + '</span>' +
            '<span class="chat-peer-nick">@' + esc(o.nick || '') + '</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="icon-btn plain" data-act="user-menu" data-id="' + esc(o.id) + '" aria-label="Действия">⋯</button>' +
      '</div>' +
      '<div class="chat-messages" id="chatMessages">' + chatMessagesHtml() + '</div>' +
      '<div class="chat-composer">' +
        (allowed
          ? '<input class="social-input chat-input" id="chatInput" type="text" placeholder="Сообщение…" maxlength="4000" autocomplete="off"' + (state.voiceRecording ? ' hidden' : '') + '>' +
            '<div class="chat-recording" id="chatRecording"' + (state.voiceRecording ? '' : ' hidden') + '>' +
              '<span class="chat-rec-dot"></span>' +
              '<span class="chat-rec-label">Голосовое сообщение…</span>' +
              '<span class="chat-rec-time" id="chatRecTime">0:00 / 1:00</span>' +
            '</div>' +
            '<button type="button" class="btn chat-mic' + (state.voiceRecording ? ' recording' : '') + '" id="chatMicBtn" data-act="voice-toggle" aria-label="' + (state.voiceRecording ? 'Остановить и отправить' : 'Записать голосовое') + '"' + (state.voiceSending ? ' disabled' : '') + '>' + (state.voiceRecording ? ICON.micStop : ICON.mic) + '</button>' +
            '<button type="button" class="btn gold chat-send" data-act="send-message" aria-label="Отправить"' + (state.voiceRecording ? ' hidden' : '') + '>' + ICON.send + '</button>'
          : '<p class="hint chat-blocked">' + esc(dmHint(o) || 'Сообщения ограничены') + '</p>') +
      '</div>';
    scrollChatToBottom();
  }

  function chatMessagesHtml() {
    if (!state.messages.length) {
      return '<div class="social-empty"><p class="hint">Сообщений пока нет. Напишите первым!</p></div>';
    }
    var html = '';
    for (var i = 0; i < state.messages.length; i++) {
      var m = state.messages[i];
      var mine = m.sender_id === me.id;
      var voice = parseVoiceMessage(m.text);
      var content = voice
        ? '<div class="voice-msg">' +
            voicePlayButton(m.id, voice) +
            '<span class="voice-duration">' + esc(formatVoiceDuration(voice.duration)) + '</span>' +
          '</div>'
        : '<div class="bubble-text">' + esc(m.text) + '</div>';
      html += '<div class="bubble-row' + (mine ? ' mine' : '') + '">' +
        '<div class="bubble-col' + (mine ? ' mine' : '') + '">' +
          '<div class="bubble' + (mine ? ' mine' : '') + (voice ? ' voice-bubble' : '') + '" data-msg="' + esc(m.id) + '">' +
            content +
            '<div class="bubble-time">' + esc(chatTime(m.created_at)) + '</div>' +
          '</div>' +
          reactionsHtml(m.id) +
        '</div>' +
      '</div>';
    }
    return html;
  }

  function reactionsHtml(messageId) {
    var list = state.reactions[messageId] || [];
    if (!list.length) return '';
    var groups = {};
    var order = [];
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (!groups[r.emoji]) {
        groups[r.emoji] = { count: 0, mine: false };
        order.push(r.emoji);
      }
      groups[r.emoji].count++;
      if (r.userId === me.id) groups[r.emoji].mine = true;
    }
    var html = '';
    for (var j = 0; j < order.length; j++) {
      var emoji = order[j];
      var g = groups[emoji];
      html += '<button type="button" class="reaction-chip' + (g.mine ? ' mine' : '') + '" data-act="reaction-chip" data-id="' + esc(messageId) + '" data-emoji="' + esc(emoji) + '" aria-label="' + (g.mine ? 'Убрать реакцию' : 'Поставить реакцию') + '">' +
        '<span>' + esc(emoji) + '</span>' + (g.count > 1 ? '<span class="reaction-count">' + g.count + '</span>' : '') +
      '</button>';
    }
    return '<div class="reaction-row">' + html + '</div>';
  }

  function renderChatMessages() {
    var el = $('chatMessages');
    if (el) el.innerHTML = chatMessagesHtml();
  }

  function isNearBottom() {
    return (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 320);
  }

  function scrollChatToBottom() {
    window.scrollTo(0, document.documentElement.scrollHeight);
  }

  // MARK: - Data

  function mapPost(row) {
    var prof = row.social_profiles || {};
    var likes = row.social_likes || [];
    var comments = row.social_comments || [];
    var parsedPost = parsePostText(row.text);
    var repostAuthor = null;
    if (row.repost_author_id) {
      var rp = row.repost_author || {};
      repostAuthor = {
        id: row.repost_author_id,
        nick: rp.nick || '',
        name: rp.name || '',
        gender: rp.gender || 'm',
        avatar_url: rp.avatar_url || ''
      };
    }
    var media = row.image_url || '';
    var isVideo = isVideoUrl(media);
    var pollVotes = [];
    var pollMyVote = -1;
    var commentCount = 0;
    if (parsedPost.poll) {
      pollVotes = parsedPost.poll.options.map(function () { return 0; });
    }
    var voteByUser = {};
    (comments || []).forEach(function (c) {
      if (!c) return;
      var voteIdx = parsePollVote(c.text);
      if (voteIdx === null) { commentCount++; return; }
      if (!parsedPost.poll || voteIdx >= pollVotes.length) return;
      var voterId = c.author_id || '';
      if (!voterId) return;
      var prev = voteByUser[voterId];
      if (!prev || (new Date(c.created_at).getTime() || 0) >= (new Date(prev.created_at).getTime() || 0)) {
        voteByUser[voterId] = { index: voteIdx, created_at: c.created_at };
      }
    });
    if (parsedPost.poll) {
      Object.keys(voteByUser).forEach(function (voterId) {
        var v = voteByUser[voterId];
        if (v.index >= 0 && v.index < pollVotes.length) pollVotes[v.index]++;
        if (me && voterId === me.id) pollMyVote = v.index;
      });
    }
    return {
      id: row.id,
      authorId: row.author_id,
      text: parsedPost.text,
      edited: parsedPost.edited,
      poll: parsedPost.poll,
      pollSuffix: parsedPost.pollSuffix,
      pollVotes: pollVotes,
      pollMyVote: pollMyVote,
      imageUrl: isVideo ? '' : media,
      videoUrl: isVideo ? media : '',
      repostOf: row.repost_of || null,
      repostAuthor: repostAuthor,
      createdAt: row.created_at,
      author: {
        id: row.author_id,
        nick: prof.nick || '',
        name: prof.name || '',
        gender: prof.gender || 'm',
        avatar_url: prof.avatar_url || ''
      },
      likeIds: likes.map(function (x) { return x.user_id; }),
      commentsCount: commentCount
    };
  }

  function parseEditedText(raw) {
    var s = String(raw == null ? '' : raw);
    if (s.indexOf(EDITED_MARK) === 0) {
      return { text: s.slice(EDITED_MARK.length), edited: true };
    }
    return { text: s, edited: false };
  }

  function parsePollVote(text) {
    var s = String(text || '');
    if (s.indexOf(POLL_VOTE_PREFIX) !== 0) return null;
    var rest = s.slice(POLL_VOTE_PREFIX.length);
    if (!/^\d+$/.test(rest)) return null;
    var idx = Number(rest);
    return idx >= 0 && idx <= 3 ? idx : null;
  }

  function parsePollContent(text) {
    var s = String(text || '');
    var idx = s.indexOf(POLL_MARK);
    if (idx === -1) return { text: s, poll: null, pollSuffix: '' };
    var clean = s.slice(0, idx);
    var suffix = s.slice(idx);
    var poll = null;
    try {
      var data = JSON.parse(s.slice(idx + POLL_MARK.length));
      var question = data && typeof data.q === 'string' ? data.q.trim() : '';
      var opts = data && Array.isArray(data.o) ? data.o.filter(function (x) { return typeof x === 'string' && x.trim(); }).slice(0, 4) : [];
      if (question && opts.length >= 2) poll = { question: question.slice(0, 200), options: opts.map(function (x) { return x.trim().slice(0, 100); }) };
    } catch (e) { poll = null; }
    return { text: clean, poll: poll, pollSuffix: suffix };
  }

  function parsePostText(raw) {
    var ed = parseEditedText(raw);
    var po = parsePollContent(ed.text);
    return { text: po.text, edited: ed.edited, poll: po.poll, pollSuffix: po.pollSuffix };
  }

  var POST_FIELDS = 'id, author_id, text, image_url, repost_of, repost_author_id, created_at, social_profiles!social_posts_author_id_fkey(nick, name, gender, avatar_url), repost_author:social_profiles!social_posts_repost_author_id_fkey(nick, name, gender, avatar_url), social_likes(user_id), social_comments(id, author_id, text, created_at)';

  function loadFeed(reset) {
    if (state.feedBusy || !me) return;
    state.feedBusy = true;
    if (reset) state.feedDone = false;
    var q = sb.from('social_posts')
      .select(POST_FIELDS)
      .not('text', 'like', STORY_PREFIX + '%')
      .order('created_at', { ascending: false })
      .limit(PAGE_LIMIT);
    if (!reset && state.feed.length) {
      q = q.lt('created_at', state.feed[state.feed.length - 1].createdAt);
    }
    q.then(function (res) {
      state.feedBusy = false;
      state.feedLoaded = true;
      if (res.error) {
        toast('Не удалось загрузить ленту');
        if (state.view === 'feed') render();
        return;
      }
      var rows = (res.data || []).map(mapPost);
      if (reset) {
        state.feed = rows;
      } else {
        var seen = {};
        for (var i = 0; i < state.feed.length; i++) seen[state.feed[i].id] = true;
        for (var j = 0; j < rows.length; j++) {
          if (!seen[rows[j].id]) state.feed.push(rows[j]);
        }
      }
      if (rows.length < PAGE_LIMIT) state.feedDone = true;
      if (state.view === 'feed') render();
    }).catch(function () {
      state.feedBusy = false;
      state.feedLoaded = true;
      toast('Нет связи с сервером');
      if (state.view === 'feed') render();
    });
  }

  function allPostLists() {
    return [state.feed, state.profilePosts, state.userPosts];
  }

  function getPost(postId) {
    var lists = allPostLists();
    for (var l = 0; l < lists.length; l++) {
      for (var i = 0; i < lists[l].length; i++) {
        if (lists[l][i].id === postId) return lists[l][i];
      }
    }
    return null;
  }

  function eachPost(postId, fn) {
    var lists = allPostLists();
    for (var l = 0; l < lists.length; l++) {
      for (var i = 0; i < lists[l].length; i++) {
        if (lists[l][i].id === postId) fn(lists[l][i]);
      }
    }
  }

  function removePost(postId) {
    var lists = allPostLists();
    for (var l = 0; l < lists.length; l++) {
      lists[l] = lists[l].filter(function (p) { return p.id !== postId && p.repostOf !== postId; });
    }
    state.feed = lists[0];
    state.profilePosts = lists[1];
    state.userPosts = lists[2];
  }

  function toggleLike(postId) {
    var post = getPost(postId);
    if (!post) return;
    var liked = post.likeIds.indexOf(me.id) !== -1;
    var oldLikes = post.likeIds.slice();
    if (liked) {
      post.likeIds = post.likeIds.filter(function (x) { return x !== me.id; });
      render();
      sb.from('social_likes').delete().eq('post_id', postId).eq('user_id', me.id).then(function (res) {
        if (res.error) { eachPost(postId, function (p) { p.likeIds = oldLikes.slice(); }); render(); toast('Не удалось убрать отметку'); }
      }).catch(function () {});
    } else {
      post.likeIds = post.likeIds.concat([me.id]);
      render();
      sb.from('social_likes').insert({ post_id: postId, user_id: me.id }).then(function (res) {
        if (res.error) { eachPost(postId, function (p) { p.likeIds = oldLikes.slice(); }); render(); toast('Не удалось поставить отметку'); }
      }).catch(function () {});
    }
  }

  function onPostDoubleTap(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('button, a, input, textarea, select, video, audio')) {
      lastPostTapId = null;
      return;
    }
    var card = t.closest('.post-card');
    if (!card) {
      lastPostTapId = null;
      return;
    }
    var postId = card.getAttribute('data-post');
    if (!postId) return;
    var now = Date.now();
    if (lastPostTapId === postId && now - lastPostTapAt < 350) {
      lastPostTapId = null;
      lastPostTapAt = 0;
      doubleTapLike(postId);
    } else {
      lastPostTapId = postId;
      lastPostTapAt = now;
    }
  }

  function doubleTapLike(postId) {
    var post = getPost(postId);
    if (!post || !me) return;
    if (post.likeIds.indexOf(me.id) === -1) toggleLike(postId);
    var card = document.querySelector('.post-card[data-post="' + postId + '"]');
    if (!card || card.querySelector('.post-like-pop')) return;
    var pop = document.createElement('div');
    pop.className = 'post-like-pop';
    pop.innerHTML = ICON.heartFilled;
    card.appendChild(pop);
    setTimeout(function () {
      if (pop.parentNode) pop.parentNode.removeChild(pop);
    }, 650);
  }

  function toggleComments(postId) {
    if (state.commentsOpen[postId]) {
      state.commentsOpen[postId] = false;
      render();
      return;
    }
    state.commentsOpen[postId] = true;
    state.comments[postId] = state.comments[postId] || [];
    render();
    loadComments(postId);
  }

  function loadComments(postId) {
    sb.from('social_comments')
      .select('id, post_id, author_id, text, created_at, social_profiles!social_comments_author_id_fkey(nick, name, avatar_url)')
      .not('text', 'like', POLL_VOTE_PREFIX + '%')
      .eq('post_id', postId)
      .order('created_at', { ascending: true })
      .limit(100)
      .then(function (res) {
        if (res.error) { toast('Не удалось загрузить комментарии'); return; }
        var rows = (res.data || []).filter(function (row) {
          return parsePollVote(row.text) === null;
        }).map(function (row) {
          var p = row.social_profiles || {};
          return {
            id: row.id,
            postId: row.post_id,
            authorId: row.author_id,
            text: row.text,
            createdAt: row.created_at,
            author: { nick: p.nick || '', name: p.name || '', avatar_url: p.avatar_url || '' }
          };
        });
        state.comments[postId] = rows;
        eachPost(postId, function (p) { p.commentsCount = rows.length; });
        render();
      }).catch(function () {});
  }

  function sendComment(postId) {
    var input = $('commentInput-' + postId);
    var text = input ? input.value.trim() : '';
    if (!text) return;
    sb.from('social_comments')
      .insert({ post_id: postId, author_id: me.id, text: text.slice(0, 1000) })
      .select('id, post_id, author_id, text, created_at')
      .single()
      .then(function (res) {
        if (res.error) { toast('Не удалось отправить комментарий'); return; }
        var row = res.data;
        state.comments[postId] = (state.comments[postId] || []).concat([{
          id: row.id,
          postId: postId,
          authorId: row.author_id,
          text: row.text,
          createdAt: row.created_at,
          author: { nick: me.nick, name: me.name, avatar_url: me.avatar_url || '' }
        }]);
        var count = state.comments[postId].length;
        eachPost(postId, function (p) { p.commentsCount = count; });
        render();
      }).catch(function () { toast('Нет связи с сервером'); });
  }

  function deleteComment(commentId, postId) {
    sb.from('social_comments').delete().eq('id', commentId).then(function (res) {
      if (res.error) { toast('Не удалось убрать комментарий'); return; }
      state.comments[postId] = (state.comments[postId] || []).filter(function (c) { return c.id !== commentId; });
      var count = state.comments[postId].length;
      eachPost(postId, function (p) { p.commentsCount = count; });
      render();
    }).catch(function () {});
  }

  function loadProfilePosts() {
    if (!me) return;
    state.profilePostsBusy = true;
    if (state.view === 'profile') render();
    sb.from('social_posts')
      .select(POST_FIELDS)
      .not('text', 'like', STORY_PREFIX + '%')
      .eq('author_id', me.id)
      .order('created_at', { ascending: false })
      .limit(30)
      .then(function (res) {
        state.profilePostsBusy = false;
        state.profilePostsLoaded = true;
        if (res.error) { if (state.view === 'profile') render(); return; }
        state.profilePosts = (res.data || []).map(mapPost);
        if (state.view === 'profile') render();
      }).catch(function () {
        state.profilePostsBusy = false;
        state.profilePostsLoaded = true;
        if (state.view === 'profile') render();
      });
  }

  function loadUserPosts() {
    var uid = state.userId;
    if (!uid) return;
    state.userPostsBusy = true;
    if (state.view === 'user') render();
    sb.from('social_posts')
      .select(POST_FIELDS)
      .not('text', 'like', STORY_PREFIX + '%')
      .eq('author_id', uid)
      .order('created_at', { ascending: false })
      .limit(30)
      .then(function (res) {
        if (state.view !== 'user' || state.userId !== uid) return;
        state.userPostsBusy = false;
        state.userPostsLoaded = true;
        if (res.error) { render(); return; }
        state.userPosts = (res.data || []).map(mapPost);
        render();
      }).catch(function () {
        if (state.view !== 'user' || state.userId !== uid) return;
        state.userPostsBusy = false;
        state.userPostsLoaded = true;
        render();
      });
  }

  function loadPeople() {
    var seq = ++state.peopleSeq;
    state.peopleBusy = true;
    if (state.view === 'people') {
      var current = $('peopleList');
      if (current) current.innerHTML = peopleRowsHtml();
    }
    var q = state.peopleQuery.trim().replace(/[,()*%\\]/g, ' ').trim();
    var req = sb.from('social_profiles').select('id, nick, name, gender, city, avatar_url, is_private, is_admin, is_moderator');
    if (q) req = req.or('nick.ilike.%' + q + '%,name.ilike.%' + q + '%');
    req = req.order('created_at', { ascending: false }).limit(30);
    req.then(function (res) {
      if (seq !== state.peopleSeq) return;
      state.peopleBusy = false;
      state.peopleLoaded = true;
      state.people = res.error ? [] : (res.data || []);
      if (state.view === 'people') {
        var list = $('peopleList');
        if (list) list.innerHTML = peopleRowsHtml();
        else render();
      }
    }).catch(function () {
      if (seq !== state.peopleSeq) return;
      state.peopleBusy = false;
      state.peopleLoaded = true;
      state.people = [];
      if (state.view === 'people') render();
    });
  }

  function loadChats() {
    if (!me) return;
    state.chatsBusy = true;
    if (state.view === 'chats') render();
    sb.from('social_conversations')
      .select('id, user_a, user_b, last_message_at')
      .or('user_a.eq.' + me.id + ',user_b.eq.' + me.id)
      .order('last_message_at', { ascending: false })
      .limit(50)
      .then(function (res) {
        if (res.error) {
          state.chatsBusy = false;
          state.chatsLoaded = true;
          toast('Не удалось загрузить сообщения');
          if (state.view === 'chats') render();
          return;
        }
        var convs = res.data || [];
        var ids = [];
        var otherIds = [];
        for (var i = 0; i < convs.length; i++) {
          ids.push(convs[i].id);
          otherIds.push(convs[i].user_a === me.id ? convs[i].user_b : convs[i].user_a);
        }
        var p1 = otherIds.length
          ? sb.from('social_profiles').select('id, nick, name, gender, avatar_url, dm_policy').in('id', otherIds)
          : Promise.resolve({ data: [] });
        var p2 = ids.length
          ? sb.from('social_messages').select('id, conversation_id, sender_id, text, created_at, read_at').in('conversation_id', ids).order('created_at', { ascending: false }).limit(400)
          : Promise.resolve({ data: [] });
        return Promise.all([p1, p2]).then(function (out) {
          state.chatsBusy = false;
          state.chatsLoaded = true;
          var profs = {};
          var last = {};
          var unread = {};
          (out[0].data || []).forEach(function (p) { profs[p.id] = p; });
          (out[1].data || []).forEach(function (m) {
            if (parseReactionMessage(m.text)) return;
            if (!last[m.conversation_id]) last[m.conversation_id] = m;
            if (m.sender_id !== me.id && !m.read_at) unread[m.conversation_id] = (unread[m.conversation_id] || 0) + 1;
          });
          state.chats = convs.map(function (c) {
            var oid = c.user_a === me.id ? c.user_b : c.user_a;
            return {
              id: c.id,
              otherId: oid,
              other: profs[oid] || { id: oid, nick: '', name: 'Пользователь', gender: 'm' },
              last: last[c.id] || null,
              unread: unread[c.id] || 0,
              last_message_at: c.last_message_at
            };
          });
          if (state.view === 'chats') render();
        });
      }).catch(function () {
        state.chatsBusy = false;
        state.chatsLoaded = true;
        toast('Нет связи с сервером');
        if (state.view === 'chats') render();
      });
  }

  function loadMessages(first) {
    if (!state.activeChatId) return;
    var convId = state.activeChatId;
    var near = isNearBottom();
    sb.from('social_messages')
      .select('id, conversation_id, sender_id, text, created_at, read_at')
      .eq('conversation_id', convId)
      .order('created_at', { ascending: true })
      .limit(200)
      .then(function (res) {
        if (state.view !== 'chat' || state.activeChatId !== convId) return;
        if (res.error) return;
        var rows = res.data || [];
        var msgs = [];
        var reactionRows = [];
        var ids = {};
        for (var r = 0; r < rows.length; r++) {
          var rx = parseReactionMessage(rows[r].text);
          if (rx) reactionRows.push({ row: rows[r], rx: rx });
          else {
            msgs.push(rows[r]);
            ids[rows[r].id] = true;
          }
        }
        var reactions = {};
        for (var k = 0; k < reactionRows.length; k++) {
          var rr = reactionRows[k];
          if (!ids[rr.rx.targetId]) continue;
          var target = rr.rx.targetId;
          if (!reactions[target]) reactions[target] = [];
          var entry = { rowId: rr.row.id, userId: rr.row.sender_id, emoji: rr.rx.emoji, createdAt: rr.row.created_at };
          var arr = reactions[target];
          var foundIdx = -1;
          for (var a = 0; a < arr.length; a++) {
            if (arr[a].userId === rr.row.sender_id) { foundIdx = a; break; }
          }
          if (foundIdx === -1) arr.push(entry);
          else if ((new Date(rr.row.created_at).getTime() || 0) >= (new Date(arr[foundIdx].createdAt).getTime() || 0)) arr[foundIdx] = entry;
        }
        var sigParts = [];
        for (var s = 0; s < rows.length; s++) sigParts.push(rows[s].id + ':' + rows[s].text);
        var sig = sigParts.join('|');
        var changed = sig !== state.messagesSig;
        if (changed) {
          state.messagesSig = sig;
          state.messages = msgs;
          state.reactions = reactions;
          renderChatMessages();
          if (first || near) scrollChatToBottom();
        }
        markRead(convId, msgs);
      }).catch(function () {});
  }

  function markRead(convId, msgs) {
    var hasUnread = false;
    for (var i = 0; i < msgs.length; i++) {
      if (msgs[i].sender_id !== me.id && !msgs[i].read_at) { hasUnread = true; break; }
    }
    if (!hasUnread) return;
    var now = new Date().toISOString();
    sb.from('social_messages')
      .update({ read_at: now })
      .eq('conversation_id', convId)
      .neq('sender_id', me.id)
      .is('read_at', null)
      .then(function (res) {
        if (res.error) return;
        for (var j = 0; j < state.messages.length; j++) {
          if (state.messages[j].sender_id !== me.id && !state.messages[j].read_at) state.messages[j].read_at = now;
        }
      }).catch(function () {});
  }

  function startChatPolling() {
    stopChatPolling();
    state.chatTimer = setInterval(function () {
      if (state.view !== 'chat' || !state.activeChatId) {
        stopChatPolling();
        return;
      }
      loadMessages(false);
    }, 4000);
  }

  function stopChatPolling() {
    if (state.chatTimer) {
      clearInterval(state.chatTimer);
      state.chatTimer = null;
    }
    cancelChatLongPress();
    if (state.voiceRecording || voiceRecorder || voiceStarting) cancelVoiceRecording();
    stopVoicePlayback();
  }

  // MARK: - Actions

  function compressImage(file, maxSize, quality) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var w = img.naturalWidth || img.width;
          var h = img.naturalHeight || img.height;
          var scale = Math.min(1, maxSize / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * scale));
          var ch = Math.max(1, Math.round(h * scale));
          var canvas = document.createElement('canvas');
          canvas.width = cw;
          canvas.height = ch;
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, cw, ch);
          URL.revokeObjectURL(url);
          canvas.toBlob(function (blob) {
            if (blob) resolve(blob);
            else reject(new Error('blob'));
          }, 'image/jpeg', quality || 0.85);
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('image'));
      };
      img.src = url;
    });
  }

  function uploadImage(blob, folder) {
    var name = me.id + '/' + folder + '-' + newId().replace(/-/g, '') + '.jpg';
    return sb.storage.from('social').upload(name, blob, {
      contentType: 'image/jpeg',
      cacheControl: '31536000',
      upsert: false
    }).then(function (res) {
      if (res.error) throw res.error;
      var pub = sb.storage.from('social').getPublicUrl(name);
      return pub.data.publicUrl;
    });
  }

  function uploadVideo(blob) {
    var type = blob.type || 'video/mp4';
    var ext = 'mp4';
    if (/webm/i.test(type)) ext = 'webm';
    else if (/quicktime/i.test(type)) ext = 'mov';
    else if (/3gpp/i.test(type)) ext = '3gp';
    var name = me.id + '/video-' + newId().replace(/-/g, '') + '.' + ext;
    return sb.storage.from('social').upload(name, blob, {
      contentType: type,
      cacheControl: '31536000',
      upsert: false
    }).then(function (res) {
      if (res.error) throw res.error;
      var pub = sb.storage.from('social').getPublicUrl(name);
      return pub.data.publicUrl;
    });
  }

  function showSocialProgress(text, sub) {
    var el = $('socialProgress');
    if (!el) return;
    var t = $('socialProgressText');
    var s = $('socialProgressSub');
    if (t) t.textContent = text || '';
    if (s) s.textContent = sub || '';
    el.hidden = false;
  }

  function updateSocialProgress(text, sub) {
    var t = $('socialProgressText');
    var s = $('socialProgressSub');
    if (text != null && t) t.textContent = text;
    if (sub != null && s) s.textContent = sub;
  }

  function hideSocialProgress() {
    var el = $('socialProgress');
    if (el) el.hidden = true;
  }

  function loadVideoMeta(url) {
    return new Promise(function (resolve, reject) {
      var v = document.createElement('video');
      v.preload = 'metadata';
      v.muted = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.onloadedmetadata = function () {
        var d = v.duration;
        var out = {
          duration: isFinite(d) && d > 0 ? d : 0,
          width: v.videoWidth || 720,
          height: v.videoHeight || 1280
        };
        v.onloadedmetadata = null;
        resolve(out);
      };
      v.onerror = function () { reject(new Error('metadata')); };
      v.src = url;
    });
  }

  function supportsWebCodecsVideo() {
    return typeof VideoEncoder !== 'undefined'
      && typeof AudioEncoder !== 'undefined'
      && typeof VideoFrame !== 'undefined'
      && typeof AudioData !== 'undefined'
      && typeof window.Mp4Muxer !== 'undefined'
      && !!window.Mp4Muxer.Muxer
      && !!window.Mp4Muxer.ArrayBufferTarget;
  }

  function audioDescriptionBytes(description) {
    if (!description) return null;
    var bytes;
    try {
      bytes = description instanceof Uint8Array ? description : new Uint8Array(description);
    } catch (e) {
      return null;
    }
    if (bytes.length === 2) return bytes;
    for (var i = 0; i < bytes.length - 5; i++) {
      if (bytes[i] === 0x05 && bytes[i + 1] === 0x80 && bytes[i + 2] === 0x80 && bytes[i + 3] === 0x80) {
        var len = bytes[i + 4];
        if (len > 0 && i + 5 + len <= bytes.length) {
          return bytes.slice(i + 5, i + 5 + len);
        }
      }
    }
    return null;
  }

  function encodeUserVideo(sourceUrl, meta, audioBuffer, onRatio) {
    return new Promise(function (resolve, reject) {
      var video = document.createElement('video');
      video.src = sourceUrl;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.preload = 'auto';
      video.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0.01;pointer-events:none;';
      document.body.appendChild(video);
      var finished = false;
      function cleanup() {
        try { video.pause(); } catch (e) {}
        if (video.parentNode) video.parentNode.removeChild(video);
      }
      var scale = Math.min(1, 1280 / Math.max(meta.width || 720, meta.height || 1280));
      var cw = Math.max(2, Math.floor((meta.width || 720) * scale / 2) * 2);
      var ch = Math.max(2, Math.floor((meta.height || 1280) * scale / 2) * 2);
      var fps = 30;
      var duration = meta.duration > 0 ? Math.min(meta.duration, VIDEO_MAX_SECONDS) : VIDEO_MAX_SECONDS;
      var canvas = document.createElement('canvas');
      canvas.width = cw;
      canvas.height = ch;
      var ctx = canvas.getContext('2d');
      var sampleRate = audioBuffer.sampleRate;
      var target = new window.Mp4Muxer.ArrayBufferTarget();
      var muxer = new window.Mp4Muxer.Muxer({
        target: target,
        video: { codec: 'avc', width: cw, height: ch },
        audio: { codec: 'aac', numberOfChannels: 1, sampleRate: sampleRate },
        fastStart: 'in-memory'
      });
      var failure = null;
      var videoEncoder = new VideoEncoder({
        output: function (chunk, m) {
          try { muxer.addVideoChunk(chunk, m); } catch (e) { failure = e; }
        },
        error: function (e) { failure = e; }
      });
      var audioEncoder = new AudioEncoder({
        output: function (chunk, m) {
          try {
            var outMeta;
            if (m && m.decoderConfig) {
              outMeta = {};
              for (var mk in m) outMeta[mk] = m[mk];
              var asc = audioDescriptionBytes(m.decoderConfig.description);
              if (asc) {
                var cfg = {};
                for (var ck in m.decoderConfig) cfg[ck] = m.decoderConfig[ck];
                cfg.description = asc;
                outMeta.decoderConfig = cfg;
              } else {
                delete outMeta.decoderConfig;
              }
            }
            muxer.addAudioChunk(chunk, outMeta);
          } catch (e) { failure = e; }
        },
        error: function (e) { failure = e; }
      });
      try {
        videoEncoder.configure({
          codec: 'avc1.640028',
          width: cw,
          height: ch,
          bitrate: 2500000,
          framerate: fps,
          latencyMode: 'quality',
          avc: { format: 'avc' }
        });
        audioEncoder.configure({
          codec: 'mp4a.40.2',
          sampleRate: sampleRate,
          numberOfChannels: 1,
          bitrate: 96000
        });
      } catch (e) {
        cleanup();
        reject(e);
        return;
      }
      function fail(e) {
        if (finished) return;
        finished = true;
        try { videoEncoder.close(); } catch (e2) {}
        try { audioEncoder.close(); } catch (e2) {}
        cleanup();
        reject(e || new Error('encode'));
      }
      (async function () {
        try {
          var channels = audioBuffer.numberOfChannels || 1;
          var ch0 = audioBuffer.getChannelData(0);
          var ch1 = channels > 1 ? audioBuffer.getChannelData(1) : null;
          var pcm = ch0;
          if (ch1) {
            var mixed = new Float32Array(ch0.length);
            for (var mi = 0; mi < ch0.length; mi++) mixed[mi] = (ch0[mi] + ch1[mi]) * 0.5;
            pcm = mixed;
          }
          var totalSamples = Math.min(pcm.length, Math.round(duration * sampleRate));
          var chunkSize = 24000;
          for (var off = 0; off < totalSamples; off += chunkSize) {
            if (failure) throw failure;
            var size = Math.min(chunkSize, totalSamples - off);
            var data = new Float32Array(size);
            data.set(pcm.subarray(off, off + size));
            var audioData = new AudioData({
              format: 'f32-planar',
              sampleRate: sampleRate,
              numberOfFrames: size,
              numberOfChannels: 1,
              timestamp: Math.round(off * 1000000 / sampleRate),
              data: data
            });
            audioEncoder.encode(audioData);
            audioData.close();
          }
          await new Promise(function (res, rej) {
            if (video.readyState >= 2) { res(); return; }
            video.onloadeddata = res;
            video.onerror = function () { rej(new Error('video')); };
          });
          try { await video.play(); } catch (e) { throw new Error('play'); }
          var frameIndex = 0;
          var lastRatio = -1;
          var keyEvery = fps * 2;
          while (!video.ended && !failure && !finished) {
            var t = video.currentTime;
            if (t >= duration - 0.001) break;
            var targetIndex = Math.floor(t * fps);
            while (frameIndex <= targetIndex) {
              ctx.drawImage(video, 0, 0, cw, ch);
              var frame = new VideoFrame(canvas, {
                timestamp: Math.round(frameIndex * 1000000 / fps),
                duration: Math.round(1000000 / fps)
              });
              videoEncoder.encode(frame, { keyFrame: frameIndex === 0 || frameIndex % keyEvery === 0 });
              frame.close();
              frameIndex++;
              if (videoEncoder.encodeQueueSize > 8) {
                await new Promise(function (r) { setTimeout(r, 5); });
              }
            }
            if (onRatio && duration > 0) {
              var ratio = Math.min(1, t / duration);
              if (ratio - lastRatio > 0.02) {
                lastRatio = ratio;
                onRatio(ratio);
              }
            }
            await new Promise(function (r) { requestAnimationFrame(function () { r(); }); });
          }
          if (frameIndex === 0) {
            ctx.drawImage(video, 0, 0, cw, ch);
            var first = new VideoFrame(canvas, { timestamp: 0, duration: Math.round(1000000 / fps) });
            videoEncoder.encode(first, { keyFrame: true });
            first.close();
          }
          if (failure) throw failure;
          await videoEncoder.flush();
          await audioEncoder.flush();
          if (failure) throw failure;
          muxer.finalize();
          if (finished) return;
          finished = true;
          try { videoEncoder.close(); } catch (e2) {}
          try { audioEncoder.close(); } catch (e2) {}
          cleanup();
          resolve(new Blob([target.buffer], { type: 'video/mp4' }));
        } catch (e) {
          fail(e);
        }
      })();
    });
  }

  function recordCompressedVideo(sourceUrl, meta, onRatio) {
    return new Promise(function (resolve, reject) {
      if (typeof MediaRecorder === 'undefined') { reject(new Error('no-recorder')); return; }
      var AC = window.AudioContext || window.webkitAudioContext;
      var video = document.createElement('video');
      video.src = sourceUrl;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.preload = 'auto';
      video.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0.01;pointer-events:none;';
      document.body.appendChild(video);
      var finished = false;
      var actx = null;
      var drawTimer = null;
      var watchTimer = null;
      function cleanup() {
        if (drawTimer) clearInterval(drawTimer);
        if (watchTimer) clearInterval(watchTimer);
        try { video.pause(); } catch (e) {}
        if (video.parentNode) video.parentNode.removeChild(video);
        if (actx) { try { actx.close(); } catch (e) {} }
      }
      function fail(e) {
        if (finished) return;
        finished = true;
        cleanup();
        reject(e || new Error('record'));
      }
      var scale = Math.min(1, 1280 / Math.max(meta.width || 720, meta.height || 1280));
      var cw = Math.max(2, Math.floor((meta.width || 720) * scale / 2) * 2);
      var ch = Math.max(2, Math.floor((meta.height || 1280) * scale / 2) * 2);
      var fps = 30;
      var canvas = document.createElement('canvas');
      canvas.width = cw;
      canvas.height = ch;
      var ctx = canvas.getContext('2d');
      var duration = meta.duration > 0 ? Math.min(meta.duration, VIDEO_MAX_SECONDS) : VIDEO_MAX_SECONDS;
      function start() {
        try {
          var stream = canvas.captureStream ? canvas.captureStream(fps) : null;
          if (!stream) { fail(new Error('no-capture')); return; }
          if (AC) {
            try {
              actx = new AC();
              var srcNode = actx.createMediaElementSource(video);
              var dest = actx.createMediaStreamDestination();
              srcNode.connect(dest);
              var at = dest.stream.getAudioTracks();
              for (var i = 0; i < at.length; i++) stream.addTrack(at[i]);
            } catch (e) {
              actx = null;
            }
          }
          var types = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
          var chosen = '';
          for (var t = 0; t < types.length; t++) {
            if (MediaRecorder.isTypeSupported(types[t])) { chosen = types[t]; break; }
          }
          var options = { videoBitsPerSecond: 2500000 };
          if (chosen) options.mimeType = chosen;
          var rec = new MediaRecorder(stream, options);
          var chunks = [];
          rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
          rec.onerror = function (e) { fail(e); };
          rec.onstop = function () {
            if (finished) return;
            finished = true;
            var type = (chunks[0] && chunks[0].type) || chosen || 'video/mp4';
            var blob = new Blob(chunks, { type: type.split(';')[0] });
            cleanup();
            if (!blob.size) { reject(new Error('empty')); return; }
            resolve(blob);
          };
          rec.start();
          drawTimer = setInterval(function () {
            try {
              if (video.readyState >= 2) ctx.drawImage(video, 0, 0, cw, ch);
            } catch (e) {}
          }, Math.round(1000 / fps));
          watchTimer = setInterval(function () {
            if (onRatio && duration > 0) onRatio(Math.min(1, video.currentTime / duration));
            if (video.ended || video.currentTime >= duration - 0.02) {
              stop();
            }
          }, 150);
          var stop = function () {
            try { rec.stop(); } catch (e) {}
          };
          video.onended = stop;
          video.muted = true;
          var p = video.play();
          if (p && p.then) {
            p.then(function () { try { video.muted = false; } catch (e) {} }).catch(function () {});
          }
          setTimeout(function () { if (!finished) stop(); }, (duration + 2) * 1000);
        } catch (e) {
          fail(e);
        }
      }
      video.onloadeddata = start;
      video.onerror = function () { fail(new Error('video')); };
      if (video.readyState >= 2) start();
    });
  }

  function compressVideo(file, sourceUrl, meta, onRatio) {
    var fallback = function () {
      if (file.size <= VIDEO_MAX_BYTES) return Promise.resolve(file);
      return Promise.reject(new Error('too-big'));
    };
    var tryRecord = function () {
      return recordCompressedVideo(sourceUrl, meta, onRatio).catch(function () {
        return fallback();
      });
    };
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!supportsWebCodecsVideo() || !AC) return tryRecord();
    return fetch(file).then(function (resp) {
      return resp.arrayBuffer();
    }).then(function (bytes) {
      var actx = new AC();
      return new Promise(function (resolve, reject) {
        try {
          var dec = actx.decodeAudioData(bytes.slice(0), resolve, reject);
          if (dec && dec.catch) dec.catch(function () {});
        } catch (err) {
          reject(err);
        }
      }).then(function (audioBuffer) {
        try { actx.close(); } catch (err) {}
        return encodeUserVideo(sourceUrl, meta, audioBuffer, onRatio);
      }).catch(function () {
        try { actx.close(); } catch (err) {}
        return tryRecord();
      });
    }).catch(function () {
      return tryRecord();
    });
  }

  function onVideoPicked(file) {
    if (!file) return;
    if (!/^video\//i.test(file.type || '') && !/\.(mp4|mov|m4v|webm|mkv|3gp)$/i.test(file.name || '')) {
      toast('Выберите видеофайл');
      return;
    }
    if (file.size > VIDEO_SOURCE_MAX_BYTES) {
      toast('Видео слишком большое (до 300 МБ)');
      return;
    }
    var sourceUrl = URL.createObjectURL(file);
    showSocialProgress('Проверяем видео…', '');
    loadVideoMeta(sourceUrl).then(function (meta) {
      if (meta.duration > VIDEO_MAX_SECONDS + 0.6) {
        URL.revokeObjectURL(sourceUrl);
        hideSocialProgress();
        toast('Видео должно быть не длиннее 60 секунд');
        return null;
      }
      showSocialProgress('Сжимаем видео…', '0%');
      return compressVideo(file, sourceUrl, meta, function (ratio) {
        updateSocialProgress(null, Math.round(ratio * 100) + '%');
      }).then(function (blob) {
        URL.revokeObjectURL(sourceUrl);
        if (!blob) return null;
        if (blob.size > VIDEO_MAX_BYTES) {
          hideSocialProgress();
          toast('Видео больше 30 МБ — выберите покороче');
          return null;
        }
        hideSocialProgress();
        if (state.composeVideo && state.composeVideo.url) URL.revokeObjectURL(state.composeVideo.url);
        if (state.composeImage && state.composeImage.url) URL.revokeObjectURL(state.composeImage.url);
        state.composeImage = null;
        var seconds = meta.duration > 0 ? Math.min(meta.duration, VIDEO_MAX_SECONDS) : VIDEO_MAX_SECONDS;
        state.composeVideo = {
          blob: blob,
          url: URL.createObjectURL(blob),
          duration: seconds
        };
        toast('Видео готово: ' + Math.max(1, Math.round(seconds)) + ' с');
        render();
        return null;
      });
    }).catch(function () {
      URL.revokeObjectURL(sourceUrl);
      hideSocialProgress();
      toast('Не удалось обработать видео');
    });
  }

  function onFilePicked(file) {
    var target = state.pickTarget;
    state.pickTarget = null;
    if (!target) {
      target = /^video\//i.test(file.type || '') ? 'compose-video' : 'compose';
    }
    if (target === 'compose-video') {
      onVideoPicked(file);
      return;
    }
    if (target === 'avatar') {
      compressImage(file, 480, 0.85).then(function (blob) {
        return uploadImage(blob, 'avatars');
      }).then(function (url) {
        return sb.from('social_profiles').update({ avatar_url: url }).eq('id', me.id).select().single();
      }).then(function (res) {
        if (res && res.data) {
          me = res.data;
          syncAccountProfile();
          toast('Фото профиля обновлено');
          render();
        } else {
          toast('Не удалось обновить фото');
        }
      }).catch(function () {
        toast('Не удалось загрузить фото');
      });
    } else if (target === 'compose') {
      compressImage(file, 1600, 0.85).then(function (blob) {
        if (state.composeImage && state.composeImage.url) URL.revokeObjectURL(state.composeImage.url);
        state.composeImage = { blob: blob, url: URL.createObjectURL(blob) };
        render();
      }).catch(function () {
        toast('Не удалось прочитать фото');
      });
    } else if (target === 'story') {
      compressImage(file, 1600, 0.85).then(function (blob) {
        if (!state.storyCreate) state.storyCreate = { image: null, busy: false };
        if (state.storyCreate.image && state.storyCreate.image.url) URL.revokeObjectURL(state.storyCreate.image.url);
        state.storyCreate.image = { blob: blob, url: URL.createObjectURL(blob) };
        renderStoryCreateSheet();
      }).catch(function () {
        toast('Не удалось прочитать фото');
      });
    }
  }

  function publishPost() {
    if (state.composeBusy) return;
    var text = String(state.composeText || '').trim();
    var poll = null;
    if (state.composePoll) {
      var pq = String(state.composePoll.q || '').trim();
      var optsRaw = state.composePoll.options || [];
      if (!pq) {
        toast('Введите вопрос опроса');
        return;
      }
      if (optsRaw.length < 2 || optsRaw.length > 4) {
        toast('В опросе должно быть от 2 до 4 вариантов');
        return;
      }
      var opts = [];
      for (var pi = 0; pi < optsRaw.length; pi++) {
        var opt = String(optsRaw[pi] || '').trim();
        if (!opt) {
          toast('Заполните все варианты опроса');
          return;
        }
        opts.push(opt.slice(0, 100));
      }
      poll = { q: pq.slice(0, 200), o: opts };
    }
    if (!text && !state.composeImage && !state.composeVideo && !poll) {
      toast('Напишите что-нибудь или добавьте фото или видео');
      return;
    }
    var textToStore = text;
    if (poll) {
      var pollSuffix = POLL_MARK + JSON.stringify(poll);
      var maxText = Math.max(0, 4000 - pollSuffix.length);
      textToStore = text.slice(0, maxText) + pollSuffix;
    }
    state.composeBusy = true;
    render();
    var imageUrl = null;
    var videoUrl = null;
    var chain = Promise.resolve();
    if (state.composeImage) {
      chain = chain.then(function () {
        return uploadImage(state.composeImage.blob, 'posts').then(function (url) { imageUrl = url; });
      });
    }
    if (state.composeVideo) {
      chain = chain.then(function () {
        return uploadVideo(state.composeVideo.blob).then(function (url) { videoUrl = url; });
      });
    }
    chain.then(function () {
      return sb.from('social_posts').insert({
        author_id: me.id,
        text: textToStore,
        image_url: imageUrl || videoUrl || null
      }).select('id').single();
    }).then(function (res) {
      state.composeBusy = false;
      if (res.error) {
        toast('Не удалось опубликовать');
        render();
        return;
      }
      if (state.composeImage && state.composeImage.url) URL.revokeObjectURL(state.composeImage.url);
      if (state.composeVideo && state.composeVideo.url) URL.revokeObjectURL(state.composeVideo.url);
      state.composeText = '';
      state.composeImage = null;
      state.composeVideo = null;
      state.composePoll = null;
      toast('Опубликовано');
      state.profilePostsLoaded = false;
      loadFeed(true);
    }).catch(function () {
      state.composeBusy = false;
      toast('Не удалось опубликовать');
      render();
    });
  }

  function applyPollVote(postId, index) {
    eachPost(postId, function (p) {
      if (!p.poll) return;
      var votes = p.pollVotes ? p.pollVotes.slice() : [];
      while (votes.length < p.poll.options.length) votes.push(0);
      if (typeof p.pollMyVote === 'number' && p.pollMyVote >= 0 && p.pollMyVote < votes.length) {
        votes[p.pollMyVote] = Math.max(0, votes[p.pollMyVote] - 1);
      }
      if (index >= 0 && index < votes.length) votes[index] = (votes[index] || 0) + 1;
      p.pollVotes = votes;
      p.pollMyVote = index;
    });
  }

  function pollVote(postId, index) {
    var post = getPost(postId);
    if (!post || !post.poll || !me) return;
    var options = post.poll.options || [];
    if (!isFinite(index) || index < 0 || index >= options.length) return;
    if (post.pollMyVote === index) return;
    if (pollBusy) return;
    pollBusy = true;
    var changed = post.pollMyVote >= 0;
    var marker = POLL_VOTE_PREFIX + index;
    sb.from('social_comments')
      .delete()
      .eq('post_id', postId)
      .eq('author_id', me.id)
      .like('text', POLL_VOTE_PREFIX + '%')
      .then(function (delRes) {
        if (delRes && delRes.error) throw delRes.error;
        return sb.from('social_comments').insert({ post_id: postId, author_id: me.id, text: marker });
      }).then(function (res) {
        pollBusy = false;
        if (res && res.error) {
          toast('Не удалось проголосовать');
          return;
        }
        applyPollVote(postId, index);
        toast(changed ? 'Голос изменён' : 'Голос учтён');
        render();
      }).catch(function () {
        pollBusy = false;
        toast('Нет связи с сервером');
      });
  }

  function deletePost(postId) {
    closeSheet();
    sb.from('social_posts').delete().eq('id', postId).then(function (res) {
      if (res.error) { toast('Не удалось удалить запись'); return; }
      removePost(postId);
      toast('Запись удалена');
      render();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function updateMe(patch, okMessage) {
    if (state.meBusy) return;
    state.meBusy = true;
    sb.from('social_profiles').update(patch).eq('id', me.id).select().single().then(function (res) {
      state.meBusy = false;
      if (res.error) {
        toast('Не удалось сохранить');
        render();
        return;
      }
      me = res.data;
      syncAccountProfile();
      if (okMessage) toast(okMessage);
      render();
    }).catch(function () {
      state.meBusy = false;
      toast('Нет связи с сервером');
      render();
    });
  }

  function saveProfile() {
    var name = val('profileName').trim();
    var city = val('profileCity').trim();
    var bio = val('profileBio').trim();
    if (!name) { toast('Введите имя'); return; }
    if (state.meBusy) return;
    state.meBusy = true;
    sb.from('social_profiles')
      .update({ name: name.slice(0, 60), city: city.slice(0, 60), bio: bio.slice(0, 400) })
      .eq('id', me.id)
      .select()
      .single()
      .then(function (res) {
        state.meBusy = false;
        if (res.error) { toast('Не удалось сохранить'); return; }
        me = res.data;
        syncAccountProfile();
        state.profileEdit = false;
        toast('Сохранено');
        render();
      }).catch(function () {
        state.meBusy = false;
        toast('Нет связи с сервером');
      });
  }

  function toggleFollow(userId) {
    if (!userId || userId === me.id) return;
    var current = state.follows[userId] || '';
    if (current) {
      delete state.follows[userId];
      render();
      sb.from('social_follows').delete().eq('follower_id', me.id).eq('following_id', userId).then(function (res) {
        if (res.error) {
          state.follows[userId] = current;
          render();
          toast('Не удалось отписаться');
          return;
        }
        if (state.view === 'user' && state.userId === userId) {
          state.userPostsLoaded = false;
          state.userPosts = [];
          render();
        }
        loadUserCounts(userId);
      }).catch(function () {});
    } else {
      var person = findProfile(userId);
      var isPrivate = !!(person && person.is_private);
      var status = isPrivate ? 'pending' : 'accepted';
      state.follows[userId] = status;
      render();
      sb.from('social_follows').insert({ follower_id: me.id, following_id: userId, status: status }).then(function (res) {
        if (res.error) {
          delete state.follows[userId];
          render();
          toast('Не удалось подписаться');
          return;
        }
        toast(isPrivate ? 'Заявка отправлена — записи откроются после подтверждения' : 'Вы подписались');
        if (state.view === 'user' && state.userId === userId) {
          state.userPostsLoaded = false;
          state.userPosts = [];
          render();
        }
        if (state.view === 'people') {
          var list = $('peopleList');
          if (list) list.innerHTML = peopleRowsHtml();
        }
        loadUserCounts(userId);
      }).catch(function () {});
    }
  }

  function openUser(userId) {
    if (!userId || !me) return;
    closeSheet();
    if (userId === me.id) {
      state.view = 'profile';
      state.profilePostsLoaded = false;
      render();
      return;
    }
    if (state.view !== 'user') state.prevView = state.view;
    state.view = 'user';
    state.userId = userId;
    state.user = null;
    state.userCounts = null;
    state.userPosts = [];
    state.userPostsLoaded = false;
    state.userPostsBusy = false;
    render();
    loadUserCounts(userId);
    sb.from('social_profiles')
      .select('id, nick, name, gender, city, bio, avatar_url, visibility, dm_policy, is_private, is_admin, is_moderator, created_at')
      .eq('id', userId)
      .maybeSingle()
      .then(function (res) {
        if (state.userId !== userId) return;
        if (res.error) { toast('Не удалось открыть профиль'); return; }
        state.user = res.data || null;
        if (!state.user) toast('Профиль недоступен');
        render();
      }).catch(function () {
        if (state.userId === userId) toast('Нет связи с сервером');
      });
  }

  function findProfile(id) {
    if (!id) return null;
    if (me && me.id === id) return me;
    if (state.user && state.user.id === id) return state.user;
    if (state.chatOther && state.chatOther.id === id) return state.chatOther;
    for (var i = 0; i < state.people.length; i++) if (state.people[i].id === id) return state.people[i];
    var lists = [state.feed, state.profilePosts, state.userPosts];
    for (var l = 0; l < lists.length; l++) {
      for (var j = 0; j < lists[l].length; j++) {
        if (lists[l][j].authorId === id) return lists[l][j].author;
      }
    }
    return null;
  }

  function userMenu(userId) {
    var u = findProfile(userId);
    var blocked = !!state.blocked[userId];
    var name = u ? (u.name || u.nick) : 'пользователя';
    var html =
      '<button type="button" class="settings-row" data-act="report-profile" data-id="' + esc(userId) + '"><span>Пожаловаться на ' + esc(name) + '</span><span class="value">›</span></button>' +
      '<button type="button" class="settings-row" data-act="' + (blocked ? 'unblock-user' : 'block-user') + '" data-id="' + esc(userId) + '"><span>' + (blocked ? 'Разблокировать' : 'Заблокировать') + '</span><span class="value">›</span></button>';
    openSheet('Пользователь', html);
  }

  function blockUser(userId) {
    closeSheet();
    sb.from('social_blocks').insert({ blocker_id: me.id, blocked_id: userId }).then(function (res) {
      if (res.error && !/duplicate/i.test(res.error.message || '')) { toast('Не удалось заблокировать'); return; }
      state.blocked[userId] = true;
      toast('Пользователь заблокирован');
      if (state.view === 'user') {
        state.userPosts = [];
        state.userPostsLoaded = false;
        render();
      } else if (state.view === 'chat') {
        render();
      } else {
        render();
      }
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function unblockUser(userId) {
    closeSheet();
    sb.from('social_blocks').delete().eq('blocker_id', me.id).eq('blocked_id', userId).then(function (res) {
      if (res.error) { toast('Не удалось разблокировать'); return; }
      delete state.blocked[userId];
      toast('Пользователь разблокирован');
      if (state.view === 'user' && state.userId === userId) {
        state.userPostsLoaded = false;
        state.userPosts = [];
      }
      render();
      if (state.view === 'profile') loadBlocks().then(function () { if (state.view === 'profile') render(); });
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function openBlockedSheet() {
    var ids = Object.keys(state.blocked);
    if (!ids.length) {
      openSheet('Заблокированные', '<p class="hint">Вы никого не заблокировали.</p>');
      return;
    }
    openSheet('Заблокированные', '<div class="social-center"><div class="progress-spinner"></div></div>');
    sb.from('social_profiles').select('id, nick, name, gender, avatar_url').in('id', ids).then(function (res) {
      var rows = '';
      var list = res.data || [];
      for (var i = 0; i < list.length; i++) {
        var p = list[i];
        rows += '<div class="person-card card">' +
          avatarHtml(p, 'md') +
          '<span class="person-text">' +
            '<span class="person-name">' + esc(p.name || p.nick) + '</span>' +
            '<span class="person-sub">@' + esc(p.nick) + '</span>' +
          '</span>' +
          '<button type="button" class="btn small" data-act="unblock-sheet" data-id="' + esc(p.id) + '">Разблокировать</button>' +
        '</div>';
      }
      if (!rows) rows = '<p class="hint">Вы никого не заблокировали.</p>';
      openSheet('Заблокированные', rows);
    }).catch(function () {
      openSheet('Заблокированные', '<p class="hint">Не удалось загрузить список.</p>');
    });
  }

  function unblockFromSheet(userId) {
    sb.from('social_blocks').delete().eq('blocker_id', me.id).eq('blocked_id', userId).then(function (res) {
      if (res.error) { toast('Не удалось разблокировать'); return; }
      delete state.blocked[userId];
      toast('Пользователь разблокирован');
      render();
      openBlockedSheet();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function openSheet(title, html) {
    var sheet = $('socialSheet');
    var t = $('socialSheetTitle');
    var b = $('socialSheetBody');
    if (!sheet || !t || !b) return;
    t.textContent = title || '';
    b.innerHTML = html || '';
    sheet.hidden = false;
  }

  function closeSheet() {
    var sheet = $('socialSheet');
    if (sheet) sheet.hidden = true;
    if (state.storyCreate) resetStoryCreate();
  }

  function postMenu(postId) {
    var post = getPost(postId);
    if (!post) return;
    var isRepost = !!post.repostOf;
    var canDelete = post.authorId === me.id || isStaff();
    var html = '';
    if (post.authorId === me.id) {
      html += '<button type="button" class="settings-row" data-act="edit-post" data-id="' + esc(post.id) + '"><span>Редактировать</span><span class="value">›</span></button>';
    }
    if (canDelete) {
      html += '<button type="button" class="settings-row" data-act="delete-post" data-id="' + esc(post.id) + '"><span>' + (isRepost ? 'Удалить репост' : 'Удалить запись') + '</span><span class="value">›</span></button>';
    }
    if (post.authorId !== me.id) {
      var repostId = isRepost ? post.repostOf : post.id;
      if (repostId) {
        html += '<button type="button" class="settings-row" data-act="repost" data-id="' + esc(repostId) + '"><span>Репостнуть к себе</span><span class="value">›</span></button>';
      }
    }
    html += '<button type="button" class="settings-row" data-act="report-post" data-id="' + esc(post.id) + '"><span>Пожаловаться</span><span class="value">›</span></button>' +
      '<button type="button" class="settings-row" data-act="open-user" data-id="' + esc(post.authorId) + '"><span>Открыть профиль</span><span class="value">›</span></button>';
    openSheet(isRepost ? 'Репост' : 'Запись', html);
  }

  function openEditPost(postId) {
    var post = getPost(postId);
    if (!post || post.authorId !== me.id) return;
    closeSheet();
    var maxLen = 4000 - EDITED_MARK.length;
    var html = '<div class="form-stack">' +
      '<textarea class="social-textarea edit-post-text" id="editPostText" maxlength="' + maxLen + '" placeholder="Текст записи">' + esc(post.text || '') + '</textarea>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn gold small" data-act="save-post-edit" data-id="' + esc(post.id) + '">Сохранить</button>' +
        '<button type="button" class="btn small" data-act="cancel-post-edit">Отмена</button>' +
      '</div>' +
    '</div>';
    openSheet('Редактировать запись', html);
    var ta = $('editPostText');
    if (ta) {
      setTimeout(function () {
        try {
          ta.focus();
          var end = ta.value.length;
          ta.setSelectionRange(end, end);
        } catch (e) {}
      }, 60);
    }
  }

  function applyPostEdit(postId, rawText) {
    var parsed = parsePostText(rawText);
    eachPost(postId, function (p) {
      p.text = parsed.text;
      p.edited = parsed.edited;
    });
    for (var i = 0; i < state.bookmarks.length; i++) {
      if (state.bookmarks[i].id === postId) {
        state.bookmarks[i].text = parsed.text;
        state.bookmarks[i].edited = parsed.edited;
      }
    }
  }

  function savePostEdit(postId) {
    if (!me) return;
    var post = getPost(postId);
    if (!post || post.authorId !== me.id) return;
    var area = $('editPostText');
    var text = area ? String(area.value || '').trim() : '';
    var hasMedia = !!(post.imageUrl || post.videoUrl || post.repostOf || post.poll);
    if (!text && !hasMedia) {
      toast('Введите текст записи');
      return;
    }
    if (postEditBusy) return;
    postEditBusy = true;
    var suffix = post.pollSuffix || '';
    var maxText = Math.max(0, 4000 - EDITED_MARK.length - suffix.length);
    var raw = EDITED_MARK + text.slice(0, maxText) + suffix;
    sb.from('social_posts')
      .update({ text: raw })
      .eq('id', postId)
      .then(function (res) {
        postEditBusy = false;
        if (res.error) {
          toast('Не удалось сохранить запись');
          return;
        }
        closeSheet();
        applyPostEdit(postId, raw);
        toast('Запись изменена');
        render();
      }).catch(function () {
        postEditBusy = false;
        toast('Нет связи с сервером');
      });
  }

  function reportSheet(kind, id, title) {
    var reasons = ['Спам или реклама', 'Оскорбления', 'Непристойный контент', 'Другое'];
    var html = '<p class="hint" style="padding:0 0 6px">Жалоба уйдёт владельцу сообщества.</p>';
    for (var i = 0; i < reasons.length; i++) {
      html += '<button type="button" class="settings-row" data-act="report-send" data-kind="' + esc(kind) + '" data-id="' + esc(id) + '" data-reason="' + esc(reasons[i]) + '"><span>' + esc(reasons[i]) + '</span><span class="value">›</span></button>';
    }
    openSheet(title || 'Пожаловаться', html);
  }

  function sendReport(kind, id, reason) {
    closeSheet();
    sb.from('social_reports').insert({
      reporter_id: me.id,
      target_kind: kind,
      target_id: id,
      reason: reason || ''
    }).then(function (res) {
      if (res.error) { toast('Не удалось отправить жалобу'); return; }
      toast('Жалоба отправлена. Спасибо!');
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  // MARK: - Репосты, закрытый профиль, заявки на подписку

  function refreshAfterRepost() {
    if (state.view === 'feed') { loadFeed(true); return; }
    if (state.view === 'profile') { state.profilePostsLoaded = false; render(); return; }
    if (state.view === 'user') { state.userPostsLoaded = false; state.userPosts = []; render(); return; }
    render();
  }

  function toggleRepost(originalId) {
    if (!me || !originalId) return;
    closeSheet();
    var postFields = 'id, author_id, text, image_url, repost_of';
    sb.from('social_posts')
      .select(postFields)
      .eq('id', originalId)
      .maybeSingle()
      .then(function (res) {
        if (res.error || !res.data) return null;
        var orig = res.data;
        if (!orig.repost_of) return orig;
        return sb.from('social_posts')
          .select(postFields)
          .eq('id', orig.repost_of)
          .maybeSingle()
          .then(function (res2) { return res2.data || null; });
      })
      .then(function (orig) {
        if (!orig) { toast('Запись недоступна'); return; }
        if (orig.author_id === me.id) { toast('Это ваша запись'); return; }
        var realId = orig.id;
        return sb.from('social_posts')
          .select('id')
          .eq('author_id', me.id)
          .eq('repost_of', realId)
          .limit(1)
          .then(function (r2) {
            if (r2.error) { toast('Не удалось выполнить репост'); return; }
            var existing = r2.data && r2.data[0];
            if (existing) {
              return sb.from('social_posts').delete().eq('id', existing.id).then(function (del) {
                if (del.error) { toast('Не удалось убрать репост'); return; }
                removePost(existing.id);
                toast('Репост убран');
                refreshAfterRepost();
              });
            }
            return sb.from('social_posts')
              .insert({
                author_id: me.id,
                text: parsePostText(orig.text).text || '',
                image_url: orig.image_url || null,
                repost_of: realId,
                repost_author_id: orig.author_id
              })
              .select('id')
              .single()
              .then(function (ins) {
                if (ins.error) {
                  var msg = ins.error.message || '';
                  if (/duplicate key/i.test(msg)) toast('Вы уже репостнули эту запись');
                  else if (/row-level security/i.test(msg)) toast('Нельзя репостнуть эту запись');
                  else toast('Не удалось репостнуть');
                  return;
                }
                toast('Репост у вас на странице');
                refreshAfterRepost();
              });
          });
      }).catch(function () { toast('Нет связи с сервером'); });
  }

  function togglePrivate() {
    if (!me || state.meBusy) return;
    state.meBusy = true;
    var next = !me.is_private;
    sb.from('social_profiles').update({ is_private: next }).eq('id', me.id).select().single().then(function (res) {
      state.meBusy = false;
      if (res.error) { toast('Не удалось сохранить'); render(); return; }
      me = res.data;
      syncAccountProfile();
      toast(next ? 'Профиль закрыт — новые подписчики после подтверждения' : 'Профиль открыт');
      render();
      if (!next) {
        sb.from('social_follows').update({ status: 'accepted' }).eq('following_id', me.id).eq('status', 'pending').then(function () {
          loadFollowRequests().then(function () { if (state.view === 'profile') render(); });
          loadMyCounts();
        }).catch(function () {});
      }
    }).catch(function () {
      state.meBusy = false;
      toast('Нет связи с сервером');
    });
  }

  function openFollowRequests() {
    var reqs = state.followRequests || [];
    if (!reqs.length) {
      openSheet('Заявки на подписку', '<p class="hint">Новых заявок нет.</p>');
      return;
    }
    openSheet('Заявки на подписку', '<div class="social-center"><div class="progress-spinner"></div></div>');
    var ids = reqs.map(function (r) { return r.follower_id; });
    sb.from('social_profiles').select('id, nick, name, gender, avatar_url, is_private').in('id', ids).then(function (res) {
      var profs = {};
      (res.data || []).forEach(function (p) { profs[p.id] = p; });
      var html = '';
      for (var i = 0; i < ids.length; i++) {
        var p = profs[ids[i]] || { id: ids[i], nick: '', name: 'Пользователь', gender: 'm' };
        html += '<div class="account-row">' +
          avatarHtml(p, 'sm') +
          '<span class="account-text">' +
            '<span class="account-name">' + esc(p.name || p.nick) + '</span>' +
            '<span class="account-sub">@' + esc(p.nick) + '</span>' +
          '</span>' +
          '<span class="request-actions">' +
            '<button type="button" class="btn small gold" data-act="follow-accept" data-id="' + esc(p.id) + '">Принять</button>' +
            '<button type="button" class="btn small" data-act="follow-reject" data-id="' + esc(p.id) + '">Отклонить</button>' +
          '</span>' +
        '</div>';
      }
      openSheet('Заявки на подписку', html);
    }).catch(function () {
      openSheet('Заявки на подписку', '<p class="hint">Не удалось загрузить заявки.</p>');
    });
  }

  function answerFollowRequest(userId, accept) {
    var done = function (message) {
      toast(message);
      loadFollowRequests().then(function () {
        if (state.view === 'profile') render();
      });
      loadMyCounts();
      openFollowRequests();
    };
    if (accept) {
      sb.from('social_follows')
        .update({ status: 'accepted' })
        .eq('follower_id', userId)
        .eq('following_id', me.id)
        .then(function (res) {
          if (res.error) { toast('Не удалось принять заявку'); return; }
          done('Подписчик добавлен');
        }).catch(function () { toast('Нет связи с сервером'); });
    } else {
      sb.from('social_follows')
        .delete()
        .eq('follower_id', userId)
        .eq('following_id', me.id)
        .then(function (res) {
          if (res.error) { toast('Не удалось отклонить заявку'); return; }
          done('Заявка отклонена');
        }).catch(function () { toast('Нет связи с сервером'); });
    }
  }

  // MARK: - Admin panel

  function previewText(text, max) {
    var s = String(text || '');
    if (s.length <= max) return s;
    return s.slice(0, max) + '…';
  }

  function openAdmin() {
    if (!me || !isStaff()) return;
    closeSheet();
    state.view = 'admin';
    state.admin.section = 'reports';
    state.admin.loaded = {};
    state.admin.busy = false;
    render();
  }

  function reloadAdmin() {
    state.admin.loaded = {};
    state.admin.busy = false;
    if (state.view === 'admin') render();
  }

  function loadAdminSection(section) {
    if (!me || !isStaff()) return;
    if (section === 'reports') { loadAdminReports(); return; }
    if (section === 'posts') { loadAdminPosts(); return; }
    if (section === 'people') { loadAdminPeople(); return; }
  }

  function loadAdminReports() {
    state.admin.busy = true;
    if (state.view === 'admin') render();
    sb.from('social_reports')
      .select('id, reporter_id, target_kind, target_id, reason, created_at')
      .order('created_at', { ascending: false })
      .limit(100)
      .then(function (res) {
        if (res.error) {
          state.admin.busy = false;
          state.admin.loaded.reports = true;
          toast('Не удалось загрузить жалобы');
          if (state.view === 'admin') render();
          return;
        }
        var reports = res.data || [];
        var postIds = [];
        var commentIds = [];
        var profileIds = [];
        var reporterIds = [];
        reports.forEach(function (r) {
          if (reporterIds.indexOf(r.reporter_id) === -1) reporterIds.push(r.reporter_id);
          if (r.target_kind === 'post' && postIds.indexOf(r.target_id) === -1) postIds.push(r.target_id);
          else if (r.target_kind === 'comment' && commentIds.indexOf(r.target_id) === -1) commentIds.push(r.target_id);
          else if (r.target_kind === 'profile' && profileIds.indexOf(r.target_id) === -1) profileIds.push(r.target_id);
        });
        var allProfileIds = reporterIds.concat(profileIds).filter(function (v, i, a) { return a.indexOf(v) === i; });
        var qPosts = postIds.length
          ? sb.from('social_posts').select('id, text, image_url, author_id, social_profiles!social_posts_author_id_fkey(nick, name)').in('id', postIds)
          : Promise.resolve({ data: [] });
        var qComments = commentIds.length
          ? sb.from('social_comments').select('id, text, author_id, social_profiles!social_comments_author_id_fkey(nick, name)').in('id', commentIds)
          : Promise.resolve({ data: [] });
        var qProfiles = allProfileIds.length
          ? sb.from('social_profiles').select('id, nick, name').in('id', allProfileIds)
          : Promise.resolve({ data: [] });
        return Promise.all([qPosts, qComments, qProfiles]).then(function (out) {
          var posts = {};
          var comments = {};
          var profs = {};
          (out[0].data || []).forEach(function (p) { posts[p.id] = p; });
          (out[1].data || []).forEach(function (c) { comments[c.id] = c; });
          (out[2].data || []).forEach(function (p) { profs[p.id] = p; });
          state.admin.reports = reports.map(function (r) {
            var rep = profs[r.reporter_id] || {};
            var target = null;
            var kindLabel = 'Контент';
            if (r.target_kind === 'post') {
              kindLabel = 'Запись';
              var p = posts[r.target_id];
              var pText = p ? parsePostText(p.text).text : '';
              target = p
                ? { exists: true, authorId: p.author_id, authorName: (p.social_profiles || {}).name || (p.social_profiles || {}).nick || 'Автор', text: pText || (isVideoUrl(p.image_url) ? '[видео]' : (p.image_url ? '[фото]' : '[без текста]')) }
                : { exists: false, text: 'Запись уже удалена' };
            } else if (r.target_kind === 'comment') {
              kindLabel = 'Комментарий';
              var c = comments[r.target_id];
              target = c
                ? { exists: true, authorId: c.author_id, authorName: (c.social_profiles || {}).name || (c.social_profiles || {}).nick || 'Автор', text: c.text }
                : { exists: false, text: 'Комментарий уже удалён' };
            } else if (r.target_kind === 'profile') {
              kindLabel = 'Профиль';
              var pr = profs[r.target_id];
              target = pr
                ? { exists: true, authorId: pr.id, authorName: pr.name || pr.nick, text: '@' + pr.nick }
                : { exists: false, text: 'Профиль не найден' };
            } else {
              kindLabel = 'Сообщение';
              target = { exists: false, text: 'Сообщение' };
            }
            return {
              id: r.id,
              kind: r.target_kind,
              kindLabel: kindLabel,
              targetId: r.target_id,
              reason: r.reason,
              createdAt: r.created_at,
              reporterName: rep.name || rep.nick || 'Пользователь',
              target: target
            };
          });
          state.admin.busy = false;
          state.admin.loaded.reports = true;
          if (state.view === 'admin') render();
        });
      }).catch(function () {
        state.admin.busy = false;
        state.admin.loaded.reports = true;
        toast('Нет связи с сервером');
        if (state.view === 'admin') render();
      });
  }

  function loadAdminPosts() {
    state.admin.busy = true;
    if (state.view === 'admin') render();
    sb.from('social_posts')
      .select('id, text, image_url, repost_of, created_at, author_id, social_profiles!social_posts_author_id_fkey(nick, name)')
      .not('text', 'like', STORY_PREFIX + '%')
      .order('created_at', { ascending: false })
      .limit(50)
      .then(function (res) {
        state.admin.busy = false;
        state.admin.loaded.posts = true;
        if (res.error) { toast('Не удалось загрузить записи'); if (state.view === 'admin') render(); return; }
        state.admin.posts = res.data || [];
        if (state.view === 'admin') render();
      }).catch(function () {
        state.admin.busy = false;
        state.admin.loaded.posts = true;
        if (state.view === 'admin') render();
      });
  }

  function loadAdminPeople() {
    state.admin.busy = true;
    if (state.view === 'admin') render();
    sb.from('social_profiles')
      .select('id, nick, name, gender, city, avatar_url, is_admin, is_moderator, created_at')
      .order('created_at', { ascending: false })
      .limit(100)
      .then(function (res) {
        state.admin.busy = false;
        state.admin.loaded.people = true;
        if (res.error) { toast('Не удалось загрузить пользователей'); if (state.view === 'admin') render(); return; }
        state.admin.people = res.data || [];
        if (state.view === 'admin') render();
      }).catch(function () {
        state.admin.busy = false;
        state.admin.loaded.people = true;
        if (state.view === 'admin') render();
      });
  }

  function loadAdminMessages() {
    state.admin.busy = true;
    if (state.view === 'admin') render();
    sb.from('social_messages')
      .select('id, conversation_id, sender_id, text, created_at, social_profiles!social_messages_sender_id_fkey(nick, name)')
      .order('created_at', { ascending: false })
      .limit(100)
      .then(function (res) {
        state.admin.busy = false;
        state.admin.loaded.messages = true;
        if (res.error) { toast('Не удалось загрузить сообщения'); if (state.view === 'admin') render(); return; }
        state.admin.messages = res.data || [];
        if (state.view === 'admin') render();
      }).catch(function () {
        state.admin.busy = false;
        state.admin.loaded.messages = true;
        if (state.view === 'admin') render();
      });
  }

  function renderAdmin(root) {
    if (!isStaff()) {
      state.view = 'settings';
      renderSettingsScreen(root);
      return;
    }
    var section = state.admin.section || 'reports';
    var tabs = [
      { id: 'reports', t: 'Жалобы' },
      { id: 'posts', t: 'Записи' },
      { id: 'people', t: 'Люди' }
    ];
    var seg = '<div class="segmented admin-tabs">';
    for (var i = 0; i < tabs.length; i++) {
      seg += '<button type="button" data-act="admin-section" data-v="' + tabs[i].id + '" class="' + (section === tabs[i].id ? 'active' : '') + '">' + tabs[i].t + '</button>';
    }
    seg += '</div>';
    var body = '';
    if (state.admin.busy && !state.admin.loaded[section]) {
      body = '<div class="social-center"><div class="progress-spinner"></div></div>';
    } else if (section === 'reports') {
      body = adminReportsHtml();
    } else if (section === 'posts') {
      body = adminPostsHtml();
    } else if (section === 'people') {
      body = adminPeopleHtml();
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" data-act="admin-back" aria-label="Назад">' + ICON.back + '</button>' +
        '<h1>' + (me.is_admin ? 'Админ-панель' : 'Модерация') + '</h1>' +
      '</div>' +
      seg +
      '<div class="social-list">' + body + '</div>';
    if (!state.admin.loaded[section] && !state.admin.busy) loadAdminSection(section);
  }

  function adminReportsHtml() {
    var list = state.admin.reports || [];
    if (!list.length) return '<div class="social-empty"><p class="hint">Жалоб пока нет</p></div>';
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      var t = r.target || {};
      var actions = '';
      if (r.kind === 'post' && t.exists) {
        actions += '<button type="button" class="btn small" data-act="admin-delete-post" data-id="' + esc(r.targetId) + '">Удалить запись</button>';
      } else if (r.kind === 'comment' && t.exists) {
        actions += '<button type="button" class="btn small" data-act="admin-delete-comment" data-id="' + esc(r.targetId) + '">Удалить комментарий</button>';
      }
      if (t.exists && t.authorId) {
        actions += '<button type="button" class="btn small" data-act="open-user" data-id="' + esc(t.authorId) + '">Профиль</button>';
      }
      actions += '<button type="button" class="btn small" data-act="admin-dismiss-report" data-id="' + esc(r.id) + '">Убрать жалобу</button>';
      html += '<div class="card admin-row">' +
        '<div class="admin-row-head">' +
          '<span class="pill">' + esc(r.kindLabel) + '</span>' +
          '<span class="admin-row-time">' + esc(timeAgo(r.createdAt)) + '</span>' +
        '</div>' +
        '<p class="admin-row-title">' + esc(t.exists ? (t.authorName + ': ' + previewText(t.text, 220)) : (t.text || '')) + '</p>' +
        '<p class="hint" style="padding:0">Жалоба от ' + esc(r.reporterName) + ' · ' + esc(r.reason || 'без причины') + '</p>' +
        '<div class="card-actions">' + actions + '</div>' +
      '</div>';
    }
    return html;
  }

  function adminPostsHtml() {
    var list = state.admin.posts || [];
    if (!list.length) return '<div class="social-empty"><p class="hint">Записей нет</p></div>';
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var prof = p.social_profiles || {};
      var pText = parsePostText(p.text).text;
      var text = pText || (isVideoUrl(p.image_url) ? '[видео]' : (p.image_url ? '[фото]' : (p.repost_of ? '[репост]' : '[без текста]')));
      html += '<div class="card admin-row">' +
        '<div class="admin-row-head">' +
          '<span class="admin-row-name">' + esc(prof.name || prof.nick || 'Автор') + ' <span class="post-nick">@' + esc(prof.nick || '') + '</span></span>' +
          '<span class="admin-row-time">' + esc(timeAgo(p.created_at)) + '</span>' +
        '</div>' +
        (p.image_url ? '<img class="admin-row-image" src="' + esc(p.image_url) + '" alt="Фото" loading="lazy">' : '') +
        '<p class="admin-row-title">' + esc(previewText(text, 240)) + '</p>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" data-act="admin-delete-post" data-id="' + esc(p.id) + '">Удалить</button>' +
          '<button type="button" class="btn small" data-act="open-user" data-id="' + esc(p.author_id) + '">Профиль</button>' +
        '</div>' +
      '</div>';
    }
    return html;
  }

  function adminPeopleHtml() {
    var list = state.admin.people || [];
    if (!list.length) return '<div class="social-empty"><p class="hint">Пользователей нет</p></div>';
    var canRoles = !!me.is_admin;
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var badges = (p.is_admin ? ' <span class="pill pill-admin">Админ</span>' : '') +
        (p.is_moderator && !p.is_admin ? ' <span class="pill pill-mod">Модератор</span>' : '');
      var actions = '';
      if (canRoles) {
        actions = '<div class="card-actions">' +
          '<button type="button" class="btn small" data-act="admin-toggle-admin" data-id="' + esc(p.id) + '">' + (p.is_admin ? 'Снять админа' : 'Админ') + '</button>' +
          '<button type="button" class="btn small" data-act="admin-toggle-moderator" data-id="' + esc(p.id) + '">' + (p.is_moderator ? 'Снять модератора' : 'Модератор') + '</button>' +
        '</div>';
      }
      html += '<div class="card admin-row">' +
        '<div class="admin-person">' +
          avatarHtml(p, 'sm') +
          '<div class="admin-person-text">' +
            '<div class="admin-row-name">' + esc(p.name || p.nick) + badges + '</div>' +
            '<div class="person-sub">@' + esc(p.nick) + ' · ' + esc(genderLabel(p.gender)) + (p.city ? ' · ' + esc(p.city) : '') + '</div>' +
          '</div>' +
        '</div>' +
        actions +
      '</div>';
    }
    return html;
  }

  function adminMessagesHtml() {
    var list = state.admin.messages || [];
    if (!list.length) return '<div class="social-empty"><p class="hint">Сообщений нет</p></div>';
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (parseReactionMessage(m.text)) continue;
      var prof = m.social_profiles || {};
      html += '<div class="card admin-row">' +
        '<div class="admin-row-head">' +
          '<span class="admin-row-name">' + esc(prof.name || prof.nick || 'Пользователь') + '</span>' +
          '<span class="admin-row-time">' + esc(timeAgo(m.created_at)) + '</span>' +
        '</div>' +
        '<p class="admin-row-title">' + esc(previewText(messagePreview(m.text), 240)) + '</p>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" data-act="admin-delete-message" data-id="' + esc(m.id) + '">Удалить</button>' +
        '</div>' +
      '</div>';
    }
    return html;
  }

  function adminDeletePost(postId) {
    sb.from('social_posts').delete().eq('id', postId).then(function (res) {
      if (res.error) { toast('Не удалось удалить запись'); return; }
      removePost(postId);
      toast('Запись удалена');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function adminDeleteComment(commentId) {
    sb.from('social_comments').delete().eq('id', commentId).then(function (res) {
      if (res.error) { toast('Не удалось удалить комментарий'); return; }
      Object.keys(state.comments).forEach(function (pid) {
        var arr = state.comments[pid] || [];
        var next = arr.filter(function (c) { return c.id !== commentId; });
        if (next.length !== arr.length) {
          state.comments[pid] = next;
          eachPost(pid, function (p) { p.commentsCount = next.length; });
        }
      });
      toast('Комментарий удалён');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function adminDeleteMessage(messageId) {
    sb.from('social_messages').delete().eq('id', messageId).then(function (res) {
      if (res.error) { toast('Не удалось удалить сообщение'); return; }
      toast('Сообщение удалено');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function adminDismissReport(reportId) {
    sb.from('social_reports').delete().eq('id', reportId).then(function (res) {
      if (res.error) { toast('Не удалось убрать жалобу'); return; }
      toast('Жалоба убрана');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function adminToggleAdmin(userId) {
    if (!me.is_admin) { toast('Менять роли может только администратор'); return; }
    if (userId === me.id) { toast('Нельзя снять права администратора с самого себя'); return; }
    var person = null;
    for (var i = 0; i < state.admin.people.length; i++) {
      if (state.admin.people[i].id === userId) person = state.admin.people[i];
    }
    var next = !(person && person.is_admin);
    sb.from('social_profiles').update({ is_admin: next }).eq('id', userId).then(function (res) {
      if (res.error) { toast('Не удалось сохранить'); return; }
      toast(next ? 'Права администратора выданы' : 'Права администратора сняты');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function adminToggleModerator(userId) {
    if (!me.is_admin) { toast('Менять роли может только администратор'); return; }
    var person = null;
    for (var i = 0; i < state.admin.people.length; i++) {
      if (state.admin.people[i].id === userId) person = state.admin.people[i];
    }
    var next = !(person && person.is_moderator);
    sb.from('social_profiles').update({ is_moderator: next }).eq('id', userId).then(function (res) {
      if (res.error) { toast('Не удалось сохранить'); return; }
      toast(next ? 'Права модератора выданы' : 'Права модератора сняты');
      reloadAdmin();
    }).catch(function () { toast('Нет связи с сервером'); });
  }

  function openRules() {
    openSheet('Правила сообщества',
      '<div class="post-text">' +
        '1. Уважайте друг друга — без оскорблений, унижений и вражды.\n' +
        '2. Без музыки, песен и рекламы.\n' +
        '3. Не публикуйте чужие фото без разрешения.\n' +
        '4. Если не хотите, чтобы вас видели все, выберите видимость записей в профиле.\n' +
        '5. О нарушителях можно сообщить кнопкой «Пожаловаться»; пользователя можно заблокировать.' +
      '</div>');
  }

  function conversationPair(a, b) {
    return a < b ? { user_a: a, user_b: b } : { user_a: b, user_b: a };
  }

  function openChatWithUser(otherId) {
    if (!me || !otherId || otherId === me.id) return;
    closeSheet();
    if (state.chatBusy) return;
    state.chatBusy = true;
    var pair = conversationPair(me.id, otherId);
    sb.from('social_conversations')
      .select('id')
      .eq('user_a', pair.user_a)
      .eq('user_b', pair.user_b)
      .maybeSingle()
      .then(function (res) {
        if (res.data) return res.data;
        return sb.from('social_conversations').insert(pair).select('id').single().then(function (ins) {
          if (ins.error) throw ins.error;
          return ins.data;
        });
      }).then(function (conv) {
        return sb.from('social_profiles')
          .select('id, nick, name, gender, avatar_url, dm_policy')
          .eq('id', otherId)
          .maybeSingle()
          .then(function (p) { return { conv: conv, other: p.data || findProfile(otherId) }; });
      }).then(function (out) {
        state.chatBusy = false;
        if (!out.other) { toast('Профиль не найден'); return; }
        state.activeChatId = out.conv.id;
        state.chatOther = out.other;
        state.messages = [];
        state.messagesSig = '';
        state.reactions = {};
        state.view = 'chat';
        render();
        loadMessages(true);
        startChatPolling();
      }).catch(function (err) {
        state.chatBusy = false;
        var msg = err && err.message ? err.message : '';
        if (/row-level security/i.test(msg)) toast('Пользователь ограничил личные сообщения');
        else toast('Не удалось открыть чат');
      });
  }

  function openChat(convId) {
    var c = null;
    for (var i = 0; i < state.chats.length; i++) {
      if (state.chats[i].id === convId) c = state.chats[i];
    }
    if (!c) return;
    state.activeChatId = c.id;
    state.chatOther = c.other;
    state.messages = [];
    state.messagesSig = '';
    state.reactions = {};
    state.view = 'chat';
    render();
    loadMessages(true);
    startChatPolling();
  }

  function formatVoiceDuration(sec) {
    var s = Math.max(0, Math.round(Number(sec) || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function parseVoiceMessage(text) {
    var s = String(text || '');
    if (s.indexOf(VOICE_PREFIX) !== 0) return null;
    var rest = s.slice(VOICE_PREFIX.length);
    var sep = rest.indexOf('|');
    if (sep < 1) return null;
    var duration = Number(rest.slice(0, sep));
    var src = rest.slice(sep + 1);
    if (!src || !/^https?:\/\//i.test(src)) return null;
    return { duration: isFinite(duration) && duration > 0 ? duration : 1, url: src };
  }

  function messagePreview(text) {
    var voice = parseVoiceMessage(text);
    if (voice) return 'Голосовое сообщение · ' + formatVoiceDuration(voice.duration);
    return String(text || '');
  }

  function baseAudioMime(type) {
    var mime = String(type || '').split(';')[0].trim().toLowerCase();
    return mime || 'audio/webm';
  }

  function audioExt(mime) {
    if (/mp4|m4a|aac/.test(mime)) return 'm4a';
    if (/ogg/.test(mime)) return 'ogg';
    if (/mpeg|mp3/.test(mime)) return 'mp3';
    if (/wav/.test(mime)) return 'wav';
    return 'webm';
  }

  function voiceMimeChoice() {
    if (!window.MediaRecorder || typeof MediaRecorder.isTypeSupported !== 'function') return '';
    var list = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/aac'];
    for (var i = 0; i < list.length; i++) {
      try { if (MediaRecorder.isTypeSupported(list[i])) return list[i]; } catch (e) {}
    }
    return '';
  }

  function voiceRecordingSupported() {
    return !!(navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function' && window.MediaRecorder);
  }

  function uploadVoice(blob) {
    var mime = baseAudioMime(blob.type);
    var ext = audioExt(mime);
    var name = me.id + '/voice-' + newId().replace(/-/g, '') + '.' + ext;
    return sb.storage.from('social').upload(name, blob, {
      contentType: mime,
      cacheControl: '31536000',
      upsert: false
    }).then(function (res) {
      if (res.error) throw res.error;
      var pub = sb.storage.from('social').getPublicUrl(name);
      return pub.data.publicUrl;
    });
  }

  function updateVoiceTimeText(elapsed) {
    var el = $('chatRecTime');
    if (el) el.textContent = formatVoiceDuration(elapsed) + ' / ' + formatVoiceDuration(VOICE_MAX_SECONDS);
  }

  function updateVoiceUi(recording, sending) {
    var input = $('chatInput');
    var rec = $('chatRecording');
    var mic = $('chatMicBtn');
    var send = document.querySelector('.chat-send');
    if (input) input.hidden = !!recording;
    if (rec) rec.hidden = !recording;
    if (mic) {
      mic.classList.toggle('recording', !!recording);
      mic.disabled = !!sending;
      mic.setAttribute('aria-label', recording ? 'Остановить и отправить' : 'Записать голосовое');
      mic.innerHTML = recording ? ICON.micStop : ICON.mic;
    }
    if (send) send.hidden = !!recording;
    if (recording) updateVoiceTimeText(0);
  }

  function stopVoiceTimer() {
    if (voiceTimer) {
      clearInterval(voiceTimer);
      voiceTimer = null;
    }
  }

  function startVoiceTimer() {
    stopVoiceTimer();
    updateVoiceTimeText(0);
    voiceTimer = setInterval(function () {
      var elapsed = (Date.now() - voiceStartedAt) / 1000;
      updateVoiceTimeText(Math.min(VOICE_MAX_SECONDS, elapsed));
      if (elapsed >= VOICE_MAX_SECONDS) stopVoiceRecording();
    }, 250);
  }

  function stopVoiceTracks() {
    if (voiceStream) {
      try { voiceStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
      voiceStream = null;
    }
  }

  function cancelVoiceRecording() {
    stopVoiceTimer();
    var rec = voiceRecorder;
    voiceRecorder = null;
    voiceStarting = false;
    if (rec) {
      rec.onstop = null;
      rec.ondataavailable = null;
      rec.onerror = null;
      try { if (rec.state !== 'inactive') rec.stop(); } catch (e) {}
    }
    stopVoiceTracks();
    voiceChunks = [];
    state.voiceRecording = false;
    updateVoiceUi(false, !!state.voiceSending);
  }

  function stopVoiceRecording() {
    if (!voiceRecorder) return;
    if (voiceRecorder.state === 'inactive') { handleVoiceStop(); return; }
    try {
      voiceRecorder.stop();
    } catch (e) {
      handleVoiceStop();
    }
  }

  function handleVoiceStop() {
    var rec = voiceRecorder;
    var elapsed = (Date.now() - voiceStartedAt) / 1000;
    var mime = (rec && rec.mimeType) || voiceMimeChoice() || 'audio/webm';
    var blob = new Blob(voiceChunks, { type: baseAudioMime(mime) });
    var convId = voiceStartedConv;
    stopVoiceTimer();
    voiceRecorder = null;
    voiceChunks = [];
    voiceStarting = false;
    stopVoiceTracks();
    state.voiceRecording = false;
    if (!blob.size || elapsed < 0.4) {
      updateVoiceUi(false, false);
      toast('Слишком короткая запись');
      return;
    }
    var duration = Math.max(1, Math.min(VOICE_MAX_SECONDS, Math.round(elapsed)));
    sendVoiceMessage(blob, duration, convId);
  }

  function startVoiceRecording() {
    if (state.voiceRecording || state.voiceSending || voiceStarting || !state.activeChatId) return;
    if (!voiceRecordingSupported()) {
      toast('Запись с микрофона не поддерживается');
      return;
    }
    voiceStarting = true;
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      voiceStream = stream;
      if (!voiceStarting || state.view !== 'chat' || !state.activeChatId) {
        voiceStarting = false;
        stopVoiceTracks();
        updateVoiceUi(false, !!state.voiceSending);
        return;
      }
      var mime = voiceMimeChoice();
      var recorder = null;
      try {
        recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      } catch (e) {
        try { recorder = new MediaRecorder(stream); } catch (e2) {
          voiceStarting = false;
          stopVoiceTracks();
          toast('Запись с микрофона не поддерживается');
          return;
        }
      }
      voiceRecorder = recorder;
      voiceChunks = [];
      voiceStartedAt = Date.now();
      voiceStartedConv = state.activeChatId;
      recorder.ondataavailable = function (ev) {
        if (ev.data && ev.data.size) voiceChunks.push(ev.data);
      };
      recorder.onstop = function () { handleVoiceStop(); };
      recorder.onerror = function () {
        cancelVoiceRecording();
        toast('Не удалось записать голосовое');
      };
      try {
        recorder.start();
      } catch (e3) {
        cancelVoiceRecording();
        toast('Не удалось начать запись');
        return;
      }
      voiceStarting = false;
      state.voiceRecording = true;
      updateVoiceUi(true, false);
      startVoiceTimer();
    }).catch(function (err) {
      voiceStarting = false;
      var name = err && err.name ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') toast('Разрешите доступ к микрофону');
      else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') toast('Микрофон не найден');
      else toast('Не удалось начать запись');
    });
  }

  function toggleVoiceRecording() {
    if (state.voiceSending || voiceStarting) return;
    if (state.voiceRecording) stopVoiceRecording();
    else startVoiceRecording();
  }

  function sendVoiceMessage(blob, duration, convId) {
    if (!me || !convId) return;
    state.voiceSending = true;
    updateVoiceUi(false, true);
    uploadVoice(blob).then(function (url) {
      var marker = VOICE_PREFIX + duration + '|' + url;
      return sb.from('social_messages')
        .insert({ conversation_id: convId, sender_id: me.id, text: marker })
        .select('id, conversation_id, sender_id, text, created_at, read_at')
        .single();
    }).then(function (res) {
      state.voiceSending = false;
      updateVoiceUi(false, false);
      if (res && res.error) {
        var msg = res.error.message || '';
        toast(/row-level security/i.test(msg) ? 'Пользователь ограничил личные сообщения' : 'Не удалось отправить голосовое');
        return;
      }
      if (!res || !res.data) return;
      if (state.view !== 'chat' || state.activeChatId !== convId) return;
      state.messages.push(res.data);
      renderChatMessages();
      scrollChatToBottom();
      loadMessages(false);
    }).catch(function () {
      state.voiceSending = false;
      updateVoiceUi(false, false);
      toast('Не удалось отправить голосовое');
    });
  }

  function isVoicePlaying(id) {
    return !!(voiceAudio && voiceAudioId === id && !voiceAudio.paused && !voiceAudio.ended);
  }

  function voicePlayButton(id, voice) {
    var playing = isVoicePlaying(id);
    return '<button type="button" class="voice-play' + (playing ? ' playing' : '') + '" data-act="play-voice" data-id="' + esc(id) + '" data-src="' + esc(voice.url) + '" aria-label="' + (playing ? 'Пауза' : 'Воспроизвести') + '">' + (playing ? ICON.pause : ICON.play) + '</button>';
  }

  function updateVoiceBtn(id, playing) {
    var btn = document.querySelector('[data-act="play-voice"][data-id="' + id + '"]');
    if (!btn) return;
    btn.classList.toggle('playing', !!playing);
    btn.innerHTML = playing ? ICON.pause : ICON.play;
    btn.setAttribute('aria-label', playing ? 'Пауза' : 'Воспроизвести');
  }

  function stopVoicePlayback() {
    if (!voiceAudio) return;
    var audio = voiceAudio;
    var id = voiceAudioId;
    voiceAudio = null;
    voiceAudioId = null;
    audio.onplay = null;
    audio.onpause = null;
    audio.onended = null;
    audio.onerror = null;
    try { audio.pause(); audio.currentTime = 0; } catch (e) {}
    if (id) updateVoiceBtn(id, false);
  }

  function toggleVoicePlayback(btn) {
    var id = btn.getAttribute('data-id');
    var src = btn.getAttribute('data-src');
    if (!id || !src) return;
    if (voiceAudio && voiceAudioId === id) {
      if (voiceAudio.paused || voiceAudio.ended) {
        if (voiceAudio.ended) { try { voiceAudio.currentTime = 0; } catch (e) {} }
        var p = voiceAudio.play();
        if (p && p.catch) p.catch(function () { toast('Не удалось воспроизвести'); });
      } else {
        voiceAudio.pause();
      }
      return;
    }
    stopVoicePlayback();
    var audio = new Audio(src);
    voiceAudio = audio;
    voiceAudioId = id;
    audio.onplay = function () { updateVoiceBtn(id, true); };
    audio.onpause = function () { updateVoiceBtn(id, false); };
    audio.onended = function () {
      voiceAudio = null;
      voiceAudioId = null;
      updateVoiceBtn(id, false);
    };
    audio.onerror = function () {
      voiceAudio = null;
      voiceAudioId = null;
      updateVoiceBtn(id, false);
      toast('Не удалось воспроизвести голосовое');
    };
    var pr = audio.play();
    if (pr && pr.catch) pr.catch(function () {
      voiceAudio = null;
      voiceAudioId = null;
      updateVoiceBtn(id, false);
    });
  }

  function parseReactionMessage(text) {
    var s = String(text || '');
    if (s.indexOf(REACTION_PREFIX) !== 0) return null;
    var rest = s.slice(REACTION_PREFIX.length);
    var sep = rest.indexOf('|');
    if (sep < 1) return null;
    var targetId = rest.slice(0, sep);
    var emoji = rest.slice(sep + 1);
    if (!targetId || !emoji) return null;
    return { targetId: targetId, emoji: emoji };
  }

  function myReactionFor(messageId) {
    var list = state.reactions[messageId] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].userId === me.id) return list[i];
    }
    return null;
  }

  function openReactionPicker(messageId) {
    if (!me || !messageId) return;
    var mine = myReactionFor(messageId);
    var html = '<div class="reaction-picker">';
    for (var i = 0; i < REACTION_EMOJIS.length; i++) {
      var e = REACTION_EMOJIS[i];
      html += '<button type="button" class="reaction-option' + (mine && mine.emoji === e ? ' selected' : '') + '" data-act="react-message" data-id="' + esc(messageId) + '" data-emoji="' + esc(e) + '">' + e + '</button>';
    }
    html += '</div><p class="hint" style="padding:6px 0 0">Нажмите на свою реакцию, чтобы убрать её.</p>';
    openSheet('Реакция', html);
  }

  function toggleReaction(messageId, emoji) {
    if (!me || !messageId || !emoji || !state.activeChatId || reactionBusy) return;
    var convId = state.activeChatId;
    var existing = myReactionFor(messageId);
    closeSheet();
    if (existing && existing.emoji === emoji) {
      reactionBusy = true;
      sb.from('social_messages').delete().eq('id', existing.rowId).then(function (res) {
        reactionBusy = false;
        if (res.error) { toast('Не удалось убрать реакцию'); return; }
        var arr = state.reactions[messageId] || [];
        state.reactions[messageId] = arr.filter(function (r) { return r.rowId !== existing.rowId; });
        if (!state.reactions[messageId].length) delete state.reactions[messageId];
        renderChatMessages();
        loadMessages(false);
      }).catch(function () {
        reactionBusy = false;
        toast('Нет связи с сервером');
      });
      return;
    }
    reactionBusy = true;
    var chain = Promise.resolve({ error: null });
    if (existing) chain = sb.from('social_messages').delete().eq('id', existing.rowId);
    chain.then(function (delRes) {
      if (delRes && delRes.error) throw delRes.error;
      var marker = REACTION_PREFIX + messageId + '|' + emoji;
      return sb.from('social_messages')
        .insert({ conversation_id: convId, sender_id: me.id, text: marker })
        .select('id, conversation_id, sender_id, text, created_at, read_at')
        .single();
    }).then(function (res) {
      reactionBusy = false;
      if (res && res.error) {
        var msg = res.error.message || '';
        toast(/row-level security/i.test(msg) ? 'Пользователь ограничил личные сообщения' : 'Не удалось поставить реакцию');
        loadMessages(false);
        return;
      }
      if (!res || !res.data) return;
      var arr = (state.reactions[messageId] || []).filter(function (r) { return r.userId !== me.id; });
      arr.push({ rowId: res.data.id, userId: me.id, emoji: emoji, createdAt: res.data.created_at });
      state.reactions[messageId] = arr;
      renderChatMessages();
      loadMessages(false);
    }).catch(function () {
      reactionBusy = false;
      toast('Нет связи с сервером');
      loadMessages(false);
    });
  }

  function cancelChatLongPress() {
    if (lpTimer) {
      clearTimeout(lpTimer);
      lpTimer = null;
    }
    lpMsgId = null;
  }

  function onChatPointerDown(ev) {
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('button, a, input, textarea')) return;
    var bubble = t.closest('#chatMessages .bubble');
    if (!bubble) return;
    var msgId = bubble.getAttribute('data-msg');
    if (!msgId) return;
    cancelChatLongPress();
    lpMsgId = msgId;
    lpX = ev.clientX || 0;
    lpY = ev.clientY || 0;
    lpTimer = setTimeout(function () {
      lpTimer = null;
      var id = lpMsgId;
      lpMsgId = null;
      if (!id) return;
      openReactionPicker(id);
    }, 500);
  }

  function onChatPointerMove(ev) {
    if (!lpTimer) return;
    var dx = (ev.clientX || 0) - lpX;
    var dy = (ev.clientY || 0) - lpY;
    if (dx * dx + dy * dy > 144) cancelChatLongPress();
  }

  function mentionContextAt(input) {
    if (!input) return null;
    var value = String(input.value || '');
    var pos = typeof input.selectionStart === 'number' ? input.selectionStart : value.length;
    var before = value.slice(0, pos);
    var m = /(^|[^A-Za-z0-9_.])@([A-Za-z0-9_.]*)$/.exec(before);
    if (!m) return null;
    var query = m[2];
    if (query.length > 24) return null;
    return { start: pos - query.length - 1, end: pos, query: query };
  }

  function textMentionsNick(text, nick) {
    if (!nick) return false;
    var s = String(text || '');
    var re = /(^|[^A-Za-z0-9_.])@([A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)*)/g;
    var target = String(nick).toLowerCase();
    var m;
    while ((m = re.exec(s))) {
      if (m[2].toLowerCase() === target) return true;
    }
    return false;
  }

  function linkifyMentions(text) {
    var s = String(text || '');
    var re = /(^|[^A-Za-z0-9_.])@([A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)*)/g;
    var out = '';
    var last = 0;
    var m;
    while ((m = re.exec(s))) {
      var start = m.index + m[1].length;
      var nick = m[2];
      out += esc(s.slice(last, start));
      out += '<button type="button" class="mention-link" data-act="open-mention" data-nick="' + esc(nick) + '">@' + esc(nick) + '</button>';
      last = re.lastIndex;
    }
    out += esc(s.slice(last));
    return out;
  }

  function ensureMentionBox() {
    var box = $('mentionSuggest');
    if (box) return box;
    box = document.createElement('div');
    box.id = 'mentionSuggest';
    box.className = 'mention-suggest';
    box.hidden = true;
    box.addEventListener('pointerdown', function (ev) { ev.preventDefault(); });
    document.body.appendChild(box);
    return box;
  }

  function positionMentionBox(box, input) {
    var rect = input.getBoundingClientRect();
    var maxH = 220;
    box.style.maxHeight = maxH + 'px';
    var boxH = Math.min(box.offsetHeight || maxH, maxH);
    var below = window.innerHeight - rect.bottom;
    var top;
    if (below >= boxH + 12 || rect.top < window.innerHeight / 2) top = rect.bottom + 6;
    else top = Math.max(8, rect.top - boxH - 6);
    box.style.left = Math.max(8, rect.left) + 'px';
    box.style.width = Math.max(200, Math.min(rect.width, window.innerWidth - 16)) + 'px';
    box.style.top = top + 'px';
  }

  function showMentionSuggest(input, items) {
    var box = ensureMentionBox();
    var filtered = (items || []).filter(function (p) {
      return p && p.id && p.nick && p.id !== me.id;
    }).slice(0, 8);
    if (!filtered.length) {
      box.innerHTML = '<div class="mention-empty">Никого не нашли</div>';
    } else {
      var html = '';
      for (var i = 0; i < filtered.length; i++) {
        var p = filtered[i];
        html += '<button type="button" class="mention-row" data-act="pick-mention" data-target="' + esc(input.id) + '" data-nick="' + esc(p.nick) + '" data-id="' + esc(p.id) + '">' +
          avatarHtml(p, 'sm') +
          '<span class="mention-row-text">' +
            '<span class="mention-row-name">' + esc(p.name || p.nick) + '</span>' +
            '<span class="mention-row-nick">@' + esc(p.nick) + '</span>' +
          '</span>' +
        '</button>';
      }
      box.innerHTML = html;
    }
    box.hidden = false;
    positionMentionBox(box, input);
  }

  function maybeShowMentions(input) {
    if (!input || !input.id) return;
    if (input.id !== 'composeText' && input.id.indexOf('commentInput-') !== 0) return;
    var ctx = mentionContextAt(input);
    if (!ctx) {
      closeMentionSuggest();
      return;
    }
    mentionInputId = input.id;
    mentionStart = ctx.start;
    mentionEnd = ctx.end;
    var query = ctx.query;
    if (mentionTimer) clearTimeout(mentionTimer);
    mentionTimer = setTimeout(function () {
      mentionTimer = null;
      var seq = ++mentionSeq;
      var q = query;
      var req = sb.from('social_profiles').select('id, nick, name, gender, avatar_url');
      if (q) req = req.or('nick.ilike.' + q + '%,name.ilike.%' + q + '%');
      req.order('nick', { ascending: true }).limit(8).then(function (res) {
        if (seq !== mentionSeq) return;
        if (!mentionInputId || mentionInputId !== input.id) return;
        if (document.activeElement !== input) return;
        showMentionSuggest(input, res && !res.error ? (res.data || []) : []);
      }).catch(function () {
        if (seq === mentionSeq && mentionInputId === input.id) showMentionSuggest(input, []);
      });
    }, 160);
  }

  function pickMention(el) {
    var targetId = el.getAttribute('data-target') || mentionInputId;
    var nick = el.getAttribute('data-nick') || '';
    var uid = el.getAttribute('data-id') || '';
    var input = targetId ? $(targetId) : null;
    if (!input || !nick) { closeMentionSuggest(); return; }
    var value = String(input.value || '');
    var start = typeof mentionStart === 'number' ? mentionStart : value.lastIndexOf('@');
    var end = typeof mentionEnd === 'number' ? mentionEnd : value.length;
    if (start < 0) start = 0;
    if (end < start) end = start;
    var insert = '@' + nick + ' ';
    var next = value.slice(0, start) + insert + value.slice(end);
    var maxLen = typeof input.maxLength === 'number' && input.maxLength > 0 ? input.maxLength : 0;
    if (maxLen && next.length > maxLen) next = next.slice(0, maxLen);
    input.value = next;
    if (uid) mentionCache[nick.toLowerCase()] = uid;
    if (input.id === 'composeText') state.composeText = next;
    var pos = Math.min(next.length, start + insert.length);
    try {
      input.focus();
      input.setSelectionRange(pos, pos);
    } catch (e) {}
    closeMentionSuggest();
  }

  function openMention(nick) {
    if (!nick || !me) return;
    closeMentionSuggest();
    var key = String(nick).toLowerCase();
    if (mentionCache[key]) {
      openUser(mentionCache[key]);
      return;
    }
    sb.from('social_profiles')
      .select('id, nick')
      .ilike('nick', nick)
      .limit(20)
      .then(function (res) {
        if (!res || res.error) { toast('Не удалось открыть профиль'); return; }
        var rows = res.data || [];
        var hit = null;
        for (var i = 0; i < rows.length; i++) {
          if (String(rows[i].nick || '').toLowerCase() === key) { hit = rows[i]; break; }
        }
        if (!hit) { toast('Пользователь @' + nick + ' не найден'); return; }
        mentionCache[key] = hit.id;
        openUser(hit.id);
      }).catch(function () { toast('Нет связи с сервером'); });
  }

  function sendMessage() {
    var input = $('chatInput');
    var text = input ? input.value.trim() : '';
    if (!text || !state.activeChatId || state.chatSending) return;
    state.chatSending = true;
    var convId = state.activeChatId;
    sb.from('social_messages')
      .insert({ conversation_id: convId, sender_id: me.id, text: text.slice(0, 4000) })
      .select('id, conversation_id, sender_id, text, created_at, read_at')
      .single()
      .then(function (res) {
        state.chatSending = false;
        if (res.error) {
          var msg = res.error.message || '';
          toast(/row-level security/i.test(msg) ? 'Пользователь ограничил личные сообщения' : 'Не удалось отправить');
          return;
        }
        if (state.activeChatId !== convId) return;
        if (input) input.value = '';
        state.messages.push(res.data);
        renderChatMessages();
        scrollChatToBottom();
        loadMessages(false);
      }).catch(function () {
        state.chatSending = false;
        toast('Нет связи с сервером');
      });
  }

  function switchTab(tab) {
    if (!session || !me) return;
    stopChatPolling();
    closeSheet();
    state.notifUnread = {};
    pendingPostFocus = null;
    state.view = tab;
    if (tab === 'feed') {
      state.storiesLoaded = false;
      render();
      if (!state.feedBusy) loadFeed(true);
    } else if (tab === 'people') {
      state.peopleLoaded = false;
      render();
    } else if (tab === 'chats') {
      state.chatsLoaded = false;
      render();
    } else if (tab === 'profile') {
      state.profilePostsLoaded = false;
      state.profileEdit = false;
      render();
      loadFollowRequests().then(function () { if (state.view === 'profile') render(); });
      loadMyCounts().then(function () { if (state.view === 'profile') render(); });
      loadFollows().then(function () { if (state.view === 'profile') render(); });
    } else {
      render();
    }
  }

  // MARK: - Уведомления

  function readNotifSeenMap() {
    try {
      var map = JSON.parse(localStorage.getItem(NOTIF_SEEN_KEY) || '{}');
      return map && typeof map === 'object' ? map : {};
    } catch (e) {
      return {};
    }
  }

  function notifSeenSet(userId) {
    var map = readNotifSeenMap();
    var list = map[userId];
    var set = {};
    if (Array.isArray(list)) {
      for (var i = 0; i < list.length; i++) set[list[i]] = true;
    }
    return set;
  }

  function markNotifSeen(userId, ids) {
    if (!userId || !ids || !ids.length) return;
    var map = readNotifSeenMap();
    var list = Array.isArray(map[userId]) ? map[userId].slice() : [];
    var set = {};
    for (var i = 0; i < list.length; i++) set[list[i]] = true;
    for (var j = 0; j < ids.length; j++) set[ids[j]] = true;
    var next = Object.keys(set);
    if (next.length > 400) next = next.slice(next.length - 400);
    map[userId] = next;
    try { localStorage.setItem(NOTIF_SEEN_KEY, JSON.stringify(map)); } catch (e) {}
  }

  function unreadNotificationCount() {
    if (!me) return 0;
    var seen = notifSeenSet(me.id);
    var count = 0;
    for (var i = 0; i < state.notifications.length; i++) {
      var n = state.notifications[i];
      if (!n.read && !seen[n.id]) count++;
    }
    return count;
  }

  function updateNotifBadge() {
    var badge = $('socialBellBadge');
    if (!badge) return;
    var count = session && me ? unreadNotificationCount() : 0;
    if (count > 0) {
      badge.textContent = count > 99 ? '99+' : String(count);
      badge.hidden = false;
    } else {
      badge.textContent = '0';
      badge.hidden = true;
    }
  }

  function updateBell(signedIn) {
    var bell = $('socialBell');
    if (bell) bell.hidden = !signedIn;
    var searchBtn = $('socialSearchBtn');
    if (searchBtn) searchBtn.hidden = !signedIn;
    if (signedIn) {
      updateNotifBadge();
    } else {
      var badge = $('socialBellBadge');
      if (badge) badge.hidden = true;
    }
  }

  function notificationText(n) {
    var a = n.actor || {};
    var name = a.name || (a.nick ? '@' + a.nick : 'Пользователь');
    if (n.kind === 'like') return name + ' понравилось вашей записи';
    if (n.kind === 'comment') return name + ' прокомментировал вашу запись';
    if (n.kind === 'request') return name + ' хочет подписаться на вас';
    if (n.kind === 'follow') return name + ' подписался на вас';
    if (n.kind === 'message') return name + ' отправил вам сообщение';
    if (n.kind === 'mention') return name + (n.mentionKind === 'comment' ? ' упомянул вас в комментарии' : ' упомянул вас в записи');
    return name;
  }

  function notificationRow(n, unread) {
    return '<button type="button" class="card notif-row' + (unread ? ' unread' : '') + '" data-act="open-notification" data-id="' + esc(n.id) + '">' +
      avatarHtml(n.actor, 'sm') +
      '<span class="notif-text">' +
        '<span class="notif-line">' + esc(notificationText(n)) + '</span>' +
        '<span class="notif-time">' + esc(timeAgo(n.createdAt)) + '</span>' +
      '</span>' +
      (unread ? '<span class="notif-dot" aria-label="Непрочитанное"></span>' : '') +
    '</button>';
  }

  function renderNotifications(root) {
    var filter = state.notifFilter === 'unread' ? 'unread' : 'all';
    var items = state.notifications || [];
    var rows = '';
    var shown = 0;
    for (var i = 0; i < items.length; i++) {
      var unread = !!state.notifUnread[items[i].id];
      if (filter === 'unread' && !unread) continue;
      rows += notificationRow(items[i], unread);
      shown++;
    }
    if (!shown) {
      var emptyText = state.notificationsBusy
        ? 'Загружаем…'
        : (filter === 'unread' ? 'Непрочитанных событий нет.' : 'Пока нет событий. Лайки, комментарии, подписки и сообщения появятся здесь.');
      rows = '<div class="social-empty"><p class="hint">' + emptyText + '</p></div>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" data-act="notifications-back" aria-label="Назад">' + ICON.back + '</button>' +
        '<h1>Уведомления</h1>' +
      '</div>' +
      '<div class="segmented notif-tabs">' +
        '<button type="button" data-act="notif-filter" data-v="all" class="' + (filter === 'all' ? 'active' : '') + '">Все</button>' +
        '<button type="button" data-act="notif-filter" data-v="unread" class="' + (filter === 'unread' ? 'active' : '') + '">Непрочитанные</button>' +
      '</div>' +
      '<div class="social-list">' + rows + '</div>';
  }

  function loadNotifications(markRead) {
    if (!me) return Promise.resolve();
    var uid = me.id;
    var seq = ++state.notifSeq;
    state.notificationsBusy = true;
    var qPosts = sb.from('social_posts')
      .select('id, created_at, social_likes(user_id, created_at), social_comments(id, author_id, text, created_at)')
      .eq('author_id', uid)
      .not('text', 'like', STORY_PREFIX + '%')
      .order('created_at', { ascending: false })
      .limit(30);
    var qFollows = sb.from('social_follows')
      .select('follower_id, status, created_at')
      .eq('following_id', uid)
      .order('created_at', { ascending: false })
      .limit(50);
    var qMessages = sb.from('social_messages')
      .select('id, conversation_id, sender_id, text, created_at, read_at')
      .neq('sender_id', uid)
      .order('created_at', { ascending: false })
      .limit(50);
    var myNick = me.nick || '';
    var mentionPattern = myNick ? '%@' + myNick + '%' : '';
    var qMentionPosts = myNick
      ? sb.from('social_posts')
        .select('id, author_id, text, created_at')
        .ilike('text', mentionPattern)
        .not('text', 'like', STORY_PREFIX + '%')
        .order('created_at', { ascending: false })
        .limit(50)
      : Promise.resolve({ data: [] });
    var qMentionComments = myNick
      ? sb.from('social_comments')
        .select('id, post_id, author_id, text, created_at')
        .ilike('text', mentionPattern)
        .order('created_at', { ascending: false })
        .limit(50)
      : Promise.resolve({ data: [] });
    return Promise.all([qPosts, qFollows, qMessages, qMentionPosts, qMentionComments]).then(function (out) {
      if (seq !== state.notifSeq || !me || me.id !== uid) return;
      var postsRes = out[0] || {};
      var followsRes = out[1] || {};
      var messagesRes = out[2] || {};
      var mentionPostsRes = out[3] || {};
      var mentionCommentsRes = out[4] || {};
      if (postsRes.error && followsRes.error && messagesRes.error && mentionPostsRes.error && mentionCommentsRes.error) {
        state.notificationsBusy = false;
        if (state.view === 'notifications') render();
        return;
      }
      var events = [];
      var actorIds = {};
      (postsRes.data || []).forEach(function (p) {
        (p.social_likes || []).forEach(function (l) {
          if (!l || l.user_id === uid) return;
          actorIds[l.user_id] = true;
          events.push({ id: 'like:' + p.id + ':' + l.user_id, kind: 'like', createdAt: l.created_at, actorId: l.user_id, postId: p.id, read: false });
        });
        (p.social_comments || []).forEach(function (c) {
          if (!c || c.author_id === uid) return;
          if (parsePollVote(c.text) !== null) return;
          actorIds[c.author_id] = true;
          events.push({ id: 'comment:' + c.id, kind: 'comment', createdAt: c.created_at, actorId: c.author_id, postId: p.id, read: false });
        });
      });
      (followsRes.data || []).forEach(function (f) {
        actorIds[f.follower_id] = true;
        events.push({
          id: 'follow:' + f.follower_id + ':' + f.created_at,
          kind: f.status === 'pending' ? 'request' : 'follow',
          createdAt: f.created_at,
          actorId: f.follower_id,
          read: false
        });
      });
      (messagesRes.data || []).forEach(function (m) {
        if (parseReactionMessage(m.text)) return;
        actorIds[m.sender_id] = true;
        events.push({
          id: 'message:' + m.id,
          kind: 'message',
          createdAt: m.created_at,
          actorId: m.sender_id,
          conversationId: m.conversation_id,
          read: !!m.read_at
        });
      });
      (mentionPostsRes.data || []).forEach(function (p) {
        if (!p || p.author_id === uid) return;
        if (!textMentionsNick(p.text, myNick)) return;
        actorIds[p.author_id] = true;
        events.push({
          id: 'mention-post:' + p.id,
          kind: 'mention',
          mentionKind: 'post',
          createdAt: p.created_at,
          actorId: p.author_id,
          postId: p.id,
          read: false
        });
      });
      (mentionCommentsRes.data || []).forEach(function (c) {
        if (!c || c.author_id === uid) return;
        if (!textMentionsNick(c.text, myNick)) return;
        actorIds[c.author_id] = true;
        events.push({
          id: 'mention-comment:' + c.id,
          kind: 'mention',
          mentionKind: 'comment',
          createdAt: c.created_at,
          actorId: c.author_id,
          postId: c.post_id,
          read: false
        });
      });
      var ids = Object.keys(actorIds);
      var qProfiles = ids.length
        ? sb.from('social_profiles').select('id, nick, name, gender, avatar_url').in('id', ids)
        : Promise.resolve({ data: [] });
      return qProfiles.then(function (pres) {
        if (seq !== state.notifSeq || !me || me.id !== uid) return;
        state.notificationsBusy = false;
        var profs = {};
        ((pres && pres.data) || []).forEach(function (pr) { profs[pr.id] = pr; });
        events.forEach(function (ev) {
          var pr = profs[ev.actorId];
          ev.actor = pr
            ? { id: pr.id, nick: pr.nick || '', name: pr.name || '', gender: pr.gender || 'm', avatar_url: pr.avatar_url || '' }
            : { id: ev.actorId, nick: '', name: 'Пользователь', gender: 'm', avatar_url: '' };
        });
        events.sort(function (a, b) {
          var ta = new Date(a.createdAt).getTime() || 0;
          var tb = new Date(b.createdAt).getTime() || 0;
          return tb - ta;
        });
        if (events.length > 80) events = events.slice(0, 80);
        state.notifications = events;
        state.notificationsLoaded = true;
        if (markRead) {
          var seen = notifSeenSet(uid);
          var unread = {};
          for (var i = 0; i < events.length; i++) {
            if (!events[i].read && !seen[events[i].id]) unread[events[i].id] = true;
          }
          var already = state.notifUnread || {};
          Object.keys(unread).forEach(function (k) { already[k] = true; });
          state.notifUnread = already;
          markNotifSeen(uid, events.map(function (e) { return e.id; }));
        }
        updateNotifBadge();
        if (state.view === 'notifications') render();
      });
    }).catch(function () {
      if (seq === state.notifSeq) state.notificationsBusy = false;
      if (state.view === 'notifications') render();
    });
  }

  function openNotifications() {
    if (!me) return;
    if (state.view !== 'notifications') state.prevView = state.view;
    state.view = 'notifications';
    state.notifUnread = {};
    render();
    loadNotifications(true);
  }

  function openNotification(id) {
    var n = null;
    for (var i = 0; i < state.notifications.length; i++) {
      if (state.notifications[i].id === id) { n = state.notifications[i]; break; }
    }
    if (!n) return;
    if (n.kind === 'like' || n.kind === 'comment' || n.kind === 'mention') {
      openPostFromNotification(n.postId);
      return;
    }
    if (n.kind === 'message') {
      openChatFromNotification(n.conversationId);
      return;
    }
    if (n.kind === 'follow' || n.kind === 'request') {
      openUser(n.actorId);
    }
  }

  function openPostFromNotification(postId) {
    if (!postId) return;
    closeSheet();
    pendingPostFocus = postId;
    state.view = 'feed';
    state.profileEdit = false;
    if (getPost(postId)) {
      render();
      return;
    }
    render();
    sb.from('social_posts')
      .select(POST_FIELDS)
      .eq('id', postId)
      .maybeSingle()
      .then(function (res) {
        if (state.view !== 'feed') return;
        if (res && res.data) {
          var p = mapPost(res.data);
          if (!getPost(p.id)) state.feed = [p].concat(state.feed);
          render();
        } else if (pendingPostFocus === postId) {
          pendingPostFocus = null;
          toast('Запись не найдена');
        }
      }).catch(function () {
        if (pendingPostFocus === postId) pendingPostFocus = null;
      });
  }

  function openChatFromNotification(convId) {
    if (!convId || !me) return;
    closeSheet();
    var known = null;
    for (var i = 0; i < state.chats.length; i++) {
      if (state.chats[i].id === convId) known = state.chats[i];
    }
    if (known) { openChat(convId); return; }
    sb.from('social_conversations')
      .select('id, user_a, user_b')
      .eq('id', convId)
      .maybeSingle()
      .then(function (res) {
        var c = res && res.data;
        if (!c) { toast('Чат не найден'); return; }
        var otherId = c.user_a === me.id ? c.user_b : c.user_a;
        return sb.from('social_profiles')
          .select('id, nick, name, gender, avatar_url, dm_policy')
          .eq('id', otherId)
          .maybeSingle()
          .then(function (pres) {
            if (!pres || !pres.data) { toast('Чат не найден'); return; }
            state.activeChatId = c.id;
            state.chatOther = pres.data;
            state.messages = [];
            state.messagesSig = '';
            state.reactions = {};
            state.view = 'chat';
            render();
            loadMessages(true);
            startChatPolling();
          });
      }).catch(function () { toast('Нет связи с сервером'); });
  }

  // MARK: - Закладки

  function readBookmarksMap() {
    try {
      var map = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '{}');
      return map && typeof map === 'object' ? map : {};
    } catch (e) {
      return {};
    }
  }

  function readBookmarkIds(userId) {
    var map = readBookmarksMap();
    var list = map[userId];
    if (!Array.isArray(list)) return [];
    return list.filter(function (x) { return typeof x === 'string' && x; });
  }

  function writeBookmarkIds(userId, ids) {
    if (!userId) return;
    var map = readBookmarksMap();
    map[userId] = (ids || []).slice(0, 300);
    try { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(map)); } catch (e) {}
  }

  function isBookmarked(postId) {
    return !!postId && state.bookmarkIds.indexOf(postId) !== -1;
  }

  function toggleBookmark(postId) {
    if (!me || !postId) return;
    var ids = state.bookmarkIds.slice();
    var idx = ids.indexOf(postId);
    var savedNow;
    if (idx !== -1) {
      ids.splice(idx, 1);
      savedNow = false;
      state.bookmarks = state.bookmarks.filter(function (p) { return p.id !== postId; });
      toast('Убрано из закладок');
    } else {
      ids.unshift(postId);
      savedNow = true;
      toast('Сохранено в закладки');
    }
    state.bookmarkIds = ids;
    writeBookmarkIds(me.id, ids);
    render();
  }

  function bookmarkMatches(post, words) {
    var a = post.author || {};
    var hay = [post.text || '', a.name || '', a.nick || ''].join(' ').toLowerCase();
    for (var i = 0; i < words.length; i++) {
      if (hay.indexOf(words[i]) === -1) return false;
    }
    return true;
  }

  function bookmarkCard(post) {
    var a = post.author || {};
    var name = a.name || a.nick || 'Пользователь';
    var text = post.text || (post.poll ? post.poll.question : (post.videoUrl ? 'Запись с видео' : (post.imageUrl ? 'Запись с фото' : 'Запись без текста')));
    return '<div class="card bookmark-card">' +
      '<div class="bookmark-body">' +
        '<p class="post-text' + (post.text ? '' : ' muted') + '">' + linkifyMentions(text) + '</p>' +
        '<p class="bookmark-author">' + esc(name) + (a.nick ? ' · @' + esc(a.nick) : '') + (post.edited ? ' · изменено' : '') + '</p>' +
      '</div>' +
      '<button type="button" class="icon-btn plain bookmark-remove" data-act="bookmark" data-id="' + esc(post.id) + '" aria-label="Убрать из закладок">' + ICON.bookmarkFilled + '</button>' +
    '</div>';
  }

  function bookmarksListHtml() {
    if (!state.bookmarkIds.length) {
      return '<div class="social-empty"><p class="hint">Здесь пока пусто. Нажмите на закладку у записи в ленте, чтобы сохранить её.</p></div>';
    }
    if (!state.bookmarksLoaded || state.bookmarksBusy) {
      return '<div class="social-empty"><p class="hint">Загружаем закладки…</p></div>';
    }
    var query = String(state.bookmarksQuery || '').trim().toLowerCase();
    var words = query ? query.split(/\s+/) : [];
    var html = '';
    var shown = 0;
    for (var i = 0; i < state.bookmarks.length; i++) {
      var p = state.bookmarks[i];
      if (words.length && !bookmarkMatches(p, words)) continue;
      html += bookmarkCard(p);
      shown++;
    }
    if (!shown) {
      html = '<div class="social-empty"><p class="hint">' + (words.length ? 'Ничего не найдено.' : 'Сохранённые записи не найдены.') + '</p></div>';
    }
    return html;
  }

  function renderBookmarksList() {
    var el = $('bookmarksList');
    if (el) el.innerHTML = bookmarksListHtml();
  }

  function renderBookmarks(root) {
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" data-act="bookmarks-back" aria-label="Назад">' + ICON.back + '</button>' +
        '<h1>Закладки</h1>' +
      '</div>' +
      (state.bookmarkIds.length
        ? '<input class="social-input bookmarks-search" id="bookmarksSearch" type="search" placeholder="Поиск по закладкам" autocomplete="off" value="' + esc(state.bookmarksQuery) + '">'
        : '') +
      '<div class="social-list" id="bookmarksList">' + bookmarksListHtml() + '</div>';
    if (!state.bookmarksLoaded && !state.bookmarksBusy) loadBookmarks();
  }

  function loadBookmarks() {
    if (!me || state.bookmarksBusy) return;
    var ids = state.bookmarkIds.slice();
    if (!ids.length) {
      state.bookmarks = [];
      state.bookmarksLoaded = true;
      state.bookmarksBusy = false;
      if (state.view === 'bookmarks') render();
      return;
    }
    state.bookmarksBusy = true;
    sb.from('social_posts')
      .select(POST_FIELDS)
      .in('id', ids)
      .then(function (res) {
        state.bookmarksBusy = false;
        state.bookmarksLoaded = true;
        if (res.error) {
          toast('Не удалось загрузить закладки');
          if (state.view === 'bookmarks') render();
          return;
        }
        var byId = {};
        (res.data || []).map(mapPost).forEach(function (p) { byId[p.id] = p; });
        var ordered = [];
        ids.forEach(function (id) { if (byId[id]) ordered.push(byId[id]); });
        state.bookmarks = ordered;
        if (state.view === 'bookmarks') render();
      }).catch(function () {
        state.bookmarksBusy = false;
        state.bookmarksLoaded = true;
        toast('Нет связи с сервером');
        if (state.view === 'bookmarks') render();
      });
  }

  function openBookmarks() {
    if (!me) return;
    state.view = 'bookmarks';
    state.profileEdit = false;
    state.bookmarksLoaded = false;
    state.bookmarksBusy = false;
    state.bookmarksQuery = '';
    render();
    loadBookmarks();
  }

  // MARK: - Поиск по сообществу

  function searchPostRow(post) {
    var a = post.author || {};
    var text = post.text || (post.poll ? post.poll.question : (post.videoUrl ? 'Запись с видео' : (post.imageUrl ? 'Запись с фото' : 'Запись без текста')));
    return '<button type="button" class="card search-post-row" data-act="open-search-post" data-id="' + esc(post.id) + '">' +
      avatarHtml(a, 'sm') +
      '<span class="search-post-text">' +
        '<span class="search-post-author">' + esc(a.name || a.nick || 'Пользователь') + (a.nick ? ' · @' + esc(a.nick) : '') + ' · ' + esc(timeAgo(post.createdAt)) + '</span>' +
        '<span class="search-post-line' + (post.text ? '' : ' muted') + '">' + esc(text) + '</span>' +
      '</span>' +
    '</button>';
  }

  function searchPersonRow(p) {
    return '<button type="button" class="card search-person-row" data-act="open-user" data-id="' + esc(p.id) + '">' +
      avatarHtml(p, 'md') +
      '<span class="search-person-text">' +
        '<span class="search-person-name">' + esc(p.name || p.nick) + '</span>' +
        '<span class="search-person-nick">@' + esc(p.nick) + '</span>' +
      '</span>' +
    '</button>';
  }

  function searchResultsHtml() {
    var q = String(state.searchQuery || '').trim();
    if (!q) {
      return '<div class="social-empty"><p class="hint">Введите запрос для поиска</p></div>';
    }
    if (state.searchBusy && !state.searchLoaded) {
      return '<div class="social-center"><div class="progress-spinner"></div></div>';
    }
    if (state.searchTab === 'people') {
      var people = state.searchPeople || [];
      if (!people.length) return '<div class="social-empty"><p class="hint">Ничего не найдено</p></div>';
      var out = '';
      for (var i = 0; i < people.length; i++) out += searchPersonRow(people[i]);
      return out;
    }
    var posts = state.searchPosts || [];
    if (!posts.length) return '<div class="social-empty"><p class="hint">Ничего не найдено</p></div>';
    var html = '';
    for (var j = 0; j < posts.length; j++) html += searchPostRow(posts[j]);
    return html;
  }

  function renderSearchResults() {
    var el = $('searchResults');
    if (el) el.innerHTML = searchResultsHtml();
  }

  function renderSearch(root) {
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" data-act="search-back" aria-label="Назад">' + ICON.back + '</button>' +
        '<h1>Поиск</h1>' +
      '</div>' +
      '<input class="social-input search-field" id="searchInput" type="search" placeholder="Поиск по записям и людям" autocomplete="off" value="' + esc(state.searchQuery) + '">' +
      '<div class="segmented search-tabs">' +
        '<button type="button" data-act="search-tab" data-v="posts" class="' + (state.searchTab === 'posts' ? 'active' : '') + '">Записи</button>' +
        '<button type="button" data-act="search-tab" data-v="people" class="' + (state.searchTab === 'people' ? 'active' : '') + '">Люди</button>' +
      '</div>' +
      '<div class="social-list" id="searchResults">' + searchResultsHtml() + '</div>';
  }

  function runSearch() {
    if (!me) return;
    var q = String(state.searchQuery || '').trim();
    var seq = ++state.searchSeq;
    if (!q) {
      state.searchPosts = [];
      state.searchPeople = [];
      state.searchBusy = false;
      state.searchLoaded = true;
      renderSearchResults();
      return;
    }
    state.searchBusy = true;
    state.searchLoaded = false;
    renderSearchResults();
    if (state.searchTab === 'posts') {
      sb.from('social_posts')
        .select('id, author_id, text, image_url, repost_of, created_at, social_profiles!social_posts_author_id_fkey(nick, name, gender, avatar_url)')
        .ilike('text', '%' + q + '%')
        .not('text', 'like', STORY_PREFIX + '%')
        .order('created_at', { ascending: false })
        .limit(30)
        .then(function (res) {
          if (seq !== state.searchSeq) return;
          state.searchBusy = false;
          state.searchLoaded = true;
          state.searchPosts = res && !res.error ? (res.data || []).map(mapPost) : [];
          renderSearchResults();
        }).catch(function () {
          if (seq !== state.searchSeq) return;
          state.searchBusy = false;
          state.searchLoaded = true;
          state.searchPosts = [];
          renderSearchResults();
        });
      return;
    }
    var pat = '%' + q + '%';
    var qNick = sb.from('social_profiles').select('id, nick, name, gender, avatar_url').ilike('nick', pat).order('nick', { ascending: true }).limit(30);
    var qName = sb.from('social_profiles').select('id, nick, name, gender, avatar_url').ilike('name', pat).order('nick', { ascending: true }).limit(30);
    Promise.all([qNick, qName]).then(function (out) {
      if (seq !== state.searchSeq) return;
      state.searchBusy = false;
      state.searchLoaded = true;
      var rows = [];
      if (out[0] && !out[0].error) rows = rows.concat(out[0].data || []);
      if (out[1] && !out[1].error) rows = rows.concat(out[1].data || []);
      var seen = {};
      var list = [];
      rows.forEach(function (p) {
        if (!p || !p.id || seen[p.id]) return;
        seen[p.id] = true;
        list.push(p);
      });
      list.sort(function (a, b) { return String(a.nick || '').localeCompare(String(b.nick || '')); });
      state.searchPeople = list.slice(0, 30);
      renderSearchResults();
    }).catch(function () {
      if (seq !== state.searchSeq) return;
      state.searchBusy = false;
      state.searchLoaded = true;
      state.searchPeople = [];
      renderSearchResults();
    });
  }

  function openSearch() {
    if (!me) return;
    if (state.view !== 'search') state.prevView = state.view;
    state.view = 'search';
    state.searchQuery = '';
    state.searchTab = 'posts';
    state.searchPosts = [];
    state.searchPeople = [];
    state.searchBusy = false;
    state.searchLoaded = true;
    state.searchSeq++;
    if (searchTimer) {
      clearTimeout(searchTimer);
      searchTimer = null;
    }
    render();
    var input = $('searchInput');
    if (input) {
      setTimeout(function () {
        try { input.focus(); } catch (e) {}
      }, 80);
    }
  }

  // MARK: - Events

  function onClick(ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id') || '';
    var postId = el.getAttribute('data-post') || '';
    if (act === 'setup-save') { saveSetup(); return; }
    if (act === 'copy-schema') { copySchema(); return; }
    if (act === 'open-notifications') { openNotifications(); return; }
    if (act === 'open-search') { openSearch(); return; }
    if (act === 'open-story') { openStoryViewer(id); return; }
    if (act === 'new-story') { openStoryCreate(); return; }
    if (act === 'close-story') { closeStoryViewer(); return; }
    if (act === 'story-prev') { prevStory(); return; }
    if (act === 'story-next') { advanceStory(); return; }
    if (act === 'send-story-reply') { sendStoryReply(); return; }
    if (act === 'pick-story-image') { state.pickTarget = 'story'; triggerFilePicker('image/*'); return; }
    if (act === 'remove-story-image') {
      if (state.storyCreate && state.storyCreate.image && state.storyCreate.image.url) URL.revokeObjectURL(state.storyCreate.image.url);
      if (state.storyCreate) state.storyCreate.image = null;
      renderStoryCreateSheet();
      return;
    }
    if (act === 'publish-story') { publishStory(); return; }
    if (act === 'search-back') {
      if (searchTimer) {
        clearTimeout(searchTimer);
        searchTimer = null;
      }
      state.searchSeq++;
      state.view = state.prevView && state.prevView !== 'search' ? state.prevView : 'feed';
      render();
      if (state.view === 'chat' && state.activeChatId) {
        loadMessages(false);
        startChatPolling();
      }
      return;
    }
    if (act === 'search-tab') {
      var stab = el.getAttribute('data-v') === 'people' ? 'people' : 'posts';
      if (stab === state.searchTab) return;
      state.searchTab = stab;
      render();
      if (String(state.searchQuery || '').trim()) {
        if (searchTimer) {
          clearTimeout(searchTimer);
          searchTimer = null;
        }
        runSearch();
      }
      return;
    }
    if (act === 'open-search-post') {
      openPostFromNotification(id);
      return;
    }
    if (act === 'open-bookmarks') { openBookmarks(); return; }
    if (act === 'bookmarks-back') { state.view = 'settings'; state.profileEdit = false; render(); return; }
    if (act === 'bookmark') { toggleBookmark(id); return; }
    if (act === 'open-notification') { openNotification(id); return; }
    if (act === 'notif-filter') { state.notifFilter = el.getAttribute('data-v') === 'unread' ? 'unread' : 'all'; render(); return; }
    if (act === 'notifications-back') {
      state.notifUnread = {};
      pendingPostFocus = null;
      state.view = state.prevView && state.prevView !== 'notifications' ? state.prevView : 'feed';
      render();
      if (state.view === 'chat' && state.activeChatId) {
        loadMessages(false);
        startChatPolling();
      }
      return;
    }
    if (act === 'auth-mode') { state.authMode = el.getAttribute('data-mode') === 'signup' ? 'signup' : 'signin'; render(); return; }
    if (act === 'pick-gender') {
      state.signupGender = el.getAttribute('data-gender') === 'f' ? 'f' : 'm';
      var gbtns = document.querySelectorAll('[data-act="pick-gender"]');
      for (var g = 0; g < gbtns.length; g++) {
        gbtns[g].classList.toggle('active', gbtns[g].getAttribute('data-gender') === state.signupGender);
      }
      return;
    }
    if (act === 'submit-auth') { submitAuth(); return; }
    if (act === 'forgot') { forgotPassword(); return; }
    if (act === 'save-password') { savePassword(); return; }
    if (act === 'pick-compose-image') { state.pickTarget = 'compose'; triggerFilePicker('image/*'); return; }
    if (act === 'pick-compose-video') { state.pickTarget = 'compose-video'; triggerFilePicker('video/*'); return; }
    if (act === 'remove-compose-image') {
      if (state.composeImage && state.composeImage.url) URL.revokeObjectURL(state.composeImage.url);
      state.composeImage = null;
      render();
      return;
    }
    if (act === 'remove-compose-video') {
      if (state.composeVideo && state.composeVideo.url) URL.revokeObjectURL(state.composeVideo.url);
      state.composeVideo = null;
      render();
      return;
    }
    if (act === 'open-poll') {
      if (!state.composePoll) {
        state.composePoll = { q: '', options: ['', ''] };
        render();
      }
      setTimeout(function () {
        var el2 = $('pollQuestion');
        if (el2) { try { el2.focus(); } catch (e) {} }
      }, 60);
      return;
    }
    if (act === 'remove-poll') {
      state.composePoll = null;
      render();
      return;
    }
    if (act === 'add-poll-option') {
      if (state.composePoll && state.composePoll.options.length < 4) {
        state.composePoll.options.push('');
        var nidx = state.composePoll.options.length - 1;
        render();
        setTimeout(function () {
          var inp = $('pollOption-' + nidx);
          if (inp) { try { inp.focus(); } catch (e) {} }
        }, 60);
      }
      return;
    }
    if (act === 'remove-poll-option') {
      var ridx = Number(el.getAttribute('data-v'));
      if (state.composePoll && state.composePoll.options.length > 2 && ridx >= 0 && ridx < state.composePoll.options.length) {
        state.composePoll.options.splice(ridx, 1);
        render();
      }
      return;
    }
    if (act === 'poll-vote') {
      pollVote(postId, Number(el.getAttribute('data-v')));
      return;
    }
    if (act === 'play-video') {
      var wrap = el.parentNode;
      var vidEl = wrap ? wrap.querySelector('video') : null;
      if (vidEl) {
        var playRes = vidEl.play();
        if (playRes && playRes.catch) playRes.catch(function () {});
      }
      el.hidden = true;
      return;
    }
    if (act === 'publish') { publishPost(); return; }
    if (act === 'load-more') { loadFeed(false); return; }
    if (act === 'like') { toggleLike(id); return; }
    if (act === 'repost') { toggleRepost(id); return; }
    if (act === 'toggle-private') { togglePrivate(); return; }
    if (act === 'follow-requests') { openFollowRequests(); return; }
    if (act === 'follow-accept') { answerFollowRequest(id, true); return; }
    if (act === 'follow-reject') { answerFollowRequest(id, false); return; }
    if (act === 'accounts') { openAccountsSheet(); return; }
    if (act === 'accounts-noop') { return; }
    if (act === 'switch-account') { switchAccount(id, false); return; }
    if (act === 'add-account') { startAddAccount(); return; }
    if (act === 'cancel-add-account') { cancelAddAccount(); return; }
    if (act === 'comments') { toggleComments(id); return; }
    if (act === 'send-comment') { sendComment(id); return; }
    if (act === 'delete-comment') { deleteComment(id, postId); return; }
    if (act === 'post-menu') { postMenu(id); return; }
    if (act === 'edit-post') { openEditPost(id); return; }
    if (act === 'save-post-edit') { savePostEdit(id); return; }
    if (act === 'cancel-post-edit') { closeSheet(); return; }
    if (act === 'delete-post') { deletePost(id); return; }
    if (act === 'report-post') { reportSheet('post', id, 'Жалоба на запись'); return; }
    if (act === 'report-profile') { reportSheet('profile', id, 'Жалоба на профиль'); return; }
    if (act === 'report-send') { sendReport(el.getAttribute('data-kind'), id, el.getAttribute('data-reason')); return; }
    if (act === 'open-user') { openUser(id); return; }
    if (act === 'follow') { toggleFollow(id); return; }
    if (act === 'open-chat-user') { openChatWithUser(id); return; }
    if (act === 'user-menu') { userMenu(id); return; }
    if (act === 'block-user') { blockUser(id); return; }
    if (act === 'unblock-user') { unblockUser(id); return; }
    if (act === 'unblock-sheet') { unblockFromSheet(id); return; }
    if (act === 'blocked-list') { openBlockedSheet(); return; }
    if (act === 'rules') { openRules(); return; }
    if (act === 'open-settings') { state.view = 'settings'; state.profileEdit = false; render(); return; }
    if (act === 'settings-back') { state.view = 'profile'; state.profileEdit = false; state.profilePostsLoaded = false; render(); return; }
    if (act === 'admin') { openAdmin(); return; }
    if (act === 'admin-back') { state.view = 'settings'; state.profileEdit = false; render(); return; }
    if (act === 'admin-toggle-moderator') { adminToggleModerator(id); return; }
    if (act === 'admin-section') {
      var sec = el.getAttribute('data-v') || 'reports';
      state.admin.section = sec;
      state.admin.loaded[sec] = false;
      state.admin.busy = false;
      render();
      return;
    }
    if (act === 'admin-delete-post') { adminDeletePost(id); return; }
    if (act === 'admin-delete-comment') { adminDeleteComment(id); return; }
    if (act === 'admin-delete-message') { adminDeleteMessage(id); return; }
    if (act === 'admin-dismiss-report') { adminDismissReport(id); return; }
    if (act === 'admin-toggle-admin') { adminToggleAdmin(id); return; }
    if (act === 'open-chat') { openChat(id); return; }
    if (act === 'back-chats') {
      stopChatPolling();
      state.view = 'chats';
      state.chatsLoaded = false;
      render();
      return;
    }
    if (act === 'back-user') {
      state.view = state.prevView || 'feed';
      render();
      return;
    }
    if (act === 'send-message') { sendMessage(); return; }
    if (act === 'react-message') { toggleReaction(id, el.getAttribute('data-emoji') || ''); return; }
    if (act === 'reaction-chip') { toggleReaction(id, el.getAttribute('data-emoji') || ''); return; }
    if (act === 'pick-mention') { pickMention(el); return; }
    if (act === 'open-mention') { openMention(el.getAttribute('data-nick') || ''); return; }
    if (act === 'voice-toggle') { toggleVoiceRecording(); return; }
    if (act === 'play-voice') { toggleVoicePlayback(el); return; }
    if (act === 'visibility') {
      var v = el.getAttribute('data-v');
      if (v && v !== me.visibility) updateMe({ visibility: v }, 'Видимость сохранена');
      return;
    }
    if (act === 'dm') {
      var d = el.getAttribute('data-v');
      if (d && d !== me.dm_policy) updateMe({ dm_policy: d }, 'Настройка сохранена');
      return;
    }
    if (act === 'edit-profile') { state.view = 'settings'; state.profileEdit = true; render(); return; }
    if (act === 'cancel-edit-profile') { state.profileEdit = false; render(); return; }
    if (act === 'save-profile') { saveProfile(); return; }
    if (act === 'pick-avatar') { state.pickTarget = 'avatar'; triggerFilePicker(); return; }
    if (act === 'logout') { logout(); return; }
  }

  function triggerFilePicker(accept) {
    var input = $('socialFileInput');
    if (!input) return;
    input.setAttribute('accept', accept || 'image/*');
    input.click();
  }

  function onInput(ev) {
    var t = ev.target;
    if (!t || !t.id) return;
    if (t.id === 'authEmail') { state.authForm.email = t.value; return; }
    if (t.id === 'authPassword') { state.authForm.password = t.value; return; }
    if (t.id === 'authNick') { state.authForm.nick = t.value; return; }
    if (t.id === 'authName') { state.authForm.name = t.value; return; }
    if (t.id === 'composeText') {
      state.composeText = t.value;
      maybeShowMentions(t);
      return;
    }
    if (t.id === 'storyText') {
      state.storyText = t.value;
      return;
    }
    if (t.id.indexOf('commentInput-') === 0) {
      maybeShowMentions(t);
      return;
    }
    if (t.id === 'pollQuestion') {
      if (state.composePoll) state.composePoll.q = t.value;
      return;
    }
    if (t.id.indexOf('pollOption-') === 0) {
      var pidx = Number(t.id.slice('pollOption-'.length));
      if (state.composePoll && pidx >= 0 && pidx < state.composePoll.options.length) {
        state.composePoll.options[pidx] = t.value;
      }
      return;
    }
    if (t.id === 'searchInput') {
      state.searchQuery = t.value;
      state.searchSeq++;
      if (searchTimer) {
        clearTimeout(searchTimer);
        searchTimer = null;
      }
      if (!t.value.trim()) {
        state.searchPosts = [];
        state.searchPeople = [];
        state.searchBusy = false;
        state.searchLoaded = true;
        renderSearchResults();
        return;
      }
      state.searchBusy = true;
      state.searchLoaded = false;
      renderSearchResults();
      searchTimer = setTimeout(function () {
        searchTimer = null;
        runSearch();
      }, 280);
      return;
    }
    if (t.id === 'bookmarksSearch') {
      state.bookmarksQuery = t.value;
      renderBookmarksList();
      return;
    }
    if (t.id === 'peopleSearch') {
      state.peopleQuery = t.value;
      clearTimeout(onInput.peopleTimer);
      onInput.peopleTimer = setTimeout(function () {
        state.peopleLoaded = true;
        state.peopleBusy = true;
        loadPeople();
      }, 350);
      return;
    }
  }

  function onKeydown(ev) {
    var t = ev.target;
    if (ev.key === 'Escape') {
      if (state.storyViewer) closeStoryViewer();
      else if (state.storyCreate) closeSheet();
      return;
    }
    if (ev.key !== 'Enter') return;
    if (!t || !t.id) return;
    if (t.id === 'storyReplyInput') {
      ev.preventDefault();
      sendStoryReply();
      return;
    }
    if (t.id === 'chatInput') {
      ev.preventDefault();
      sendMessage();
      return;
    }
    if (t.id.indexOf('commentInput-') === 0) {
      ev.preventDefault();
      var pid = t.getAttribute('data-post');
      if (pid) sendComment(pid);
    }
  }

  function bindGlobal() {
    document.addEventListener('click', onClick);
    document.addEventListener('click', onPostDoubleTap);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('pointerdown', onChatPointerDown);
    document.addEventListener('pointermove', onChatPointerMove);
    document.addEventListener('pointerup', cancelChatLongPress);
    document.addEventListener('pointercancel', cancelChatLongPress);
    document.addEventListener('contextmenu', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var bubble = t.closest('#chatMessages .bubble');
      if (!bubble) return;
      ev.preventDefault();
      cancelChatLongPress();
      var msgId = bubble.getAttribute('data-msg');
      if (msgId) openReactionPicker(msgId);
    });
    document.addEventListener('focusout', function (ev) {
      var t = ev.target;
      if (!t || !t.id) return;
      if (t.id === 'storyReplyInput') {
        resumeStoryTimer();
        return;
      }
      if (t.id === 'composeText' || t.id.indexOf('commentInput-') === 0) {
        setTimeout(function () {
          var box = $('mentionSuggest');
          if (box && !box.hidden && document.activeElement !== t) closeMentionSuggest();
        }, 180);
      }
    });
    document.addEventListener('focusin', function (ev) {
      var t = ev.target;
      if (!t || t.id !== 'storyReplyInput') return;
      pauseStoryTimer();
    });
    window.addEventListener('scroll', function () {
      var box = $('mentionSuggest');
      if (box && !box.hidden) closeMentionSuggest();
    }, true);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) return;
      if (!session || !me || !state.ready) return;
      loadNotifications(state.view === 'notifications');
      if (state.view === 'feed') loadStories();
    });

    var sheetClose = $('socialSheetClose');
    if (sheetClose) sheetClose.addEventListener('click', closeSheet);
    var sheet = $('socialSheet');
    if (sheet) {
      sheet.addEventListener('click', function (ev) {
        if (ev.target === sheet) closeSheet();
      });
    }
    var tabbar = $('socialTabbar');
    if (tabbar) {
      tabbar.addEventListener('click', function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest('[data-soc-tab]') : null;
        if (!btn) return;
        switchTab(btn.getAttribute('data-soc-tab'));
      });
    }
    var fileInput = $('socialFileInput');
    if (fileInput) {
      fileInput.addEventListener('change', function () {
        var file = fileInput.files && fileInput.files[0];
        fileInput.value = '';
        if (file) onFilePicked(file);
      });
    }
    if ('serviceWorker' in navigator) {
      try { navigator.serviceWorker.register('./sw.js'); } catch (err) {}
    }
  }

  // MARK: - Init

  function pendingFresh(rec) {
    return !!rec && (!rec.ts || Date.now() - rec.ts < 24 * 3600 * 1000);
  }

  function readPendingCommunity() {
    try {
      var raw = localStorage.getItem(SHARE_FALLBACK_KEY);
      if (!raw) return null;
      var rec = JSON.parse(raw);
      return pendingFresh(rec) ? rec : null;
    } catch (e) {
      return null;
    }
  }

  function clearPendingCommunity() {
    pendingCommunity = null;
    try { localStorage.removeItem(SHARE_FALLBACK_KEY); } catch (e) {}
  }

  function dataUrlToBlob(dataUrl) {
    try {
      var parts = String(dataUrl).split(',');
      if (parts.length < 2) return null;
      var m = /^data:([^;]+)/.exec(parts[0]);
      var mime = m ? m[1] : 'image/jpeg';
      var bin = atob(parts[1]);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Blob([bytes], { type: mime });
    } catch (e) {
      return null;
    }
  }

  function applyPendingCommunity() {
    if (!pendingCommunity || !me) return false;
    var rec = pendingCommunity;
    clearPendingCommunity();
    var blob = rec.image ? dataUrlToBlob(rec.image) : null;
    if (blob) {
      if (state.composeImage && state.composeImage.url) URL.revokeObjectURL(state.composeImage.url);
      if (state.composeVideo && state.composeVideo.url) URL.revokeObjectURL(state.composeVideo.url);
      state.composeVideo = null;
      state.composeImage = { blob: blob, url: URL.createObjectURL(blob) };
    }
    if (rec.text) state.composeText = String(rec.text).slice(0, 4000);
    state.view = 'feed';
    state.profileEdit = false;
    return true;
  }

  function bootSocial() {
    config = readConfig();
    if (!config || typeof supabase === 'undefined' || !supabase.createClient) {
      state.ready = true;
      state.view = 'setup';
      render();
      return;
    }
    sb = supabase.createClient(config.url, config.key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    sb.auth.onAuthStateChange(function (event, sess) {
      // Работу с базой запускаем вне обработчика, чтобы не блокировать сессию Supabase.
      setTimeout(function () {
        if (sess && sess.user && me && me.id === sess.user.id && (event === 'TOKEN_REFRESHED' || event === 'SIGNED_IN')) {
          saveAccountSession(sess, me);
        }
        if (event === 'PASSWORD_RECOVERY') {
          state.recoveryMode = true;
          state.ready = true;
          state.view = 'recover';
          if (sess) session = sess;
          render();
          return;
        }
        if (sess && (!session || !me)) {
          if (!session || session.user.id !== sess.user.id) startSession(sess);
        } else if (!sess && session) {
          endSession();
        }
      }, 0);
    });
    sb.auth.getSession().then(function (res) {
      var sess = res && res.data ? res.data.session : null;
      if (sess) {
        startSession(sess);
      } else {
        state.ready = true;
        state.view = 'auth';
        render();
      }
    }).catch(function () {
      state.ready = true;
      state.view = 'auth';
      render();
    });
  }

  function init() {
    bindGlobal();
    pendingCommunity = readPendingCommunity();
    bootSocial();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Model from './Jersey';
import api from '../api/axios';
import toast from 'react-hot-toast';
import ProfileAvatar from './ProfileAvatar';
import { useAuth } from '../context/AuthContext';

export default function CardTShirt({
  tshirt,
  showLike = false,
  onTshirtUpdate,
  variant = 'profile',
  embedded = false,
  currentUser = null,
  onLike,
  onComment,
  onOffer,
  onOpen,
  showLikeCountInButton = true,
  onDelete,
  isDeleting = false,
}) {
  const auth = useAuth();
  const user = auth?.user;
  const navigate = useNavigate();
  const dashboard = variant === 'dashboard';

  const modelProps = {
    ...tshirt,
    name_number_color:
      tshirt?.name_number_color ??
      tshirt?.nameNumberColor ??
      tshirt?.nameNumberColour ??
      tshirt?.nameNumbercolor,
  };

  const [liked, setLiked] = useState(Boolean(tshirt.likedByCurrentUser));
  const [likes, setLikes] = useState(tshirt.likesCount ?? 0);
  const [busy, setBusy] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const [commentOpen, setCommentOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [offerPrice, setOfferPrice] = useState('');
  const [offerMessage, setOfferMessage] = useState('');
  const [offerBusy, setOfferBusy] = useState(false);
  const [myTshirts, setMyTshirts] = useState([]);
  const [barterIds, setBarterIds] = useState([]);

  const menuRef = useRef(null);

  useEffect(() => {
    setLiked(Boolean(tshirt.likedByCurrentUser));
    setLikes(tshirt.likesCount ?? 0);
  }, [tshirt.id, tshirt.likedByCurrentUser, tshirt.likesCount]);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const owner = tshirt.owner;
  const effectiveUser = embedded ? currentUser : user;
  const isOwn =
    owner &&
    effectiveUser &&
    (owner.id === effectiveUser.id || owner.username === effectiveUser.username);

  const loadComments = useCallback(async () => {
    setLoadingComments(true);
    try {
      const { data } = await api.get(`/tshirts/${tshirt.id}/comments`);
      setComments(Array.isArray(data) ? data : []);
    } catch {
      toast.error('تعذر تحميل التعليقات');
    } finally {
      setLoadingComments(false);
    }
  }, [tshirt.id]);

  useEffect(() => {
    if (commentOpen) loadComments();
  }, [commentOpen, loadComments]);

  useEffect(() => {
    if (!offerOpen || !user) return;
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get('/tshirts/my');
        if (!cancelled) {
          setMyTshirts(Array.isArray(data) ? data : []);
        }
      } catch {
        if (!cancelled) {
          toast.error('تعذر تحميل قمصانك لعرض المقايضة');
          setMyTshirts([]);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [offerOpen, user]);

  const toggleLike = async () => {
    if (embedded) {
      onLike?.(tshirt.id);
      return;
    }
    if (!showLike || busy || !dashboard) return;
    setBusy(true);
    try {
      const { data } = liked
        ? await api.delete(`/tshirts/${tshirt.id}/like`)
        : await api.post(`/tshirts/${tshirt.id}/like`);
      const nextLiked = Boolean(data.likedByCurrentUser);
      const nextCount = data.likesCount ?? 0;
      setLiked(nextLiked);
      setLikes(nextCount);
      onTshirtUpdate?.({ ...tshirt, ...data, likedByCurrentUser: nextLiked, likesCount: nextCount });
    } catch (e) {
      const msg = e.response?.data;
      toast.error(typeof msg === 'string' ? msg : 'تعذر تحديث الإعجاب');
    } finally {
      setBusy(false);
    }
  };

  const submitComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      await api.post(`/tshirts/${tshirt.id}/comments`, { content: newComment.trim() });
      setNewComment('');
      await loadComments();
      toast.success('تم إضافة التعليق');
    } catch {
      toast.error('سجّل الدخول أو حاول مجدداً');
    }
  };

  const deleteComment = useCallback(async (commentId) => {
    try {
      await api.delete(`/tshirts/comments/${commentId}`);
      setComments((prev) => prev.filter((c) => Number(c.id) !== Number(commentId)));
      toast.success('تم حذف التعليق');
    } catch (err) {
      const m = err.response?.data;
      toast.error(typeof m === 'string' ? m : 'حدث خطأ أثناء حذف التعليق');
    }
  }, []);

  const toggleBarter = (id) => {
    setBarterIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const submitOffer = async (e) => {
    e.preventDefault();
    let cash = null;
    if (offerPrice.trim()) {
      const n = parseFloat(offerPrice.replace(',', '.'));
      if (Number.isNaN(n) || n < 0) {
        toast.error('سعر غير صالح');
        return;
      }
      if (n > 0) {
        cash = n;
      }
    }
    const hasCash = cash != null && cash > 0;
    const hasBarter = barterIds.length > 0;
    if (!hasCash && !hasBarter) {
      toast.error('أضف مبلغاً أو اختر قميصاً للمقايضة (أو الاثنين)');
      return;
    }

    const payload = {
      message: offerMessage.trim() || undefined,
    };
    if (hasCash) {
      payload.proposedPrice = cash;
    }
    if (hasBarter) {
      payload.barterTshirtIds = barterIds;
    }

    setOfferBusy(true);
    try {
      await toast.promise(api.post(`/tshirts/${tshirt.id}/offers`, payload), {
        loading: 'جاري إرسال العرض…',
        success: 'تم إرسال العرض — سيتم إشعار البائع',
        error: (err) =>
          typeof err.response?.data === 'string'
            ? err.response.data
            : 'تعذر إرسال العرض',
      });
      setOfferOpen(false);
      setOfferPrice('');
      setOfferMessage('');
      setBarterIds([]);
    } finally {
      setOfferBusy(false);
    }
  };

  const openPrivateChat = async () => {
    if (embedded) {
      onOpen?.(tshirt.id);
      setMenuOpen(false);
      return;
    }
    if (!owner?.id) {
      toast.error('لا يمكن تحديد صاحب القميص');
      return;
    }
    try {
      const { data } = await api.post('/conversations', { targetUserId: owner.id });
      const cid = data.conversationId;
      navigate(`/messages?c=${cid}`);
    } catch {
      toast.error('تعذر فتح المحادثة');
    }
    setMenuOpen(false);
  };

  const openOfferFromMenu = () => {
    if (embedded) {
      onOffer?.(tshirt.id);
      setMenuOpen(false);
      return;
    }
    setMenuOpen(false);
    setOfferOpen(true);
  };

  const handleDelete = async () => {
    if (!onDelete) return;
    try {
      await onDelete(tshirt.id);
      setDeleteConfirmOpen(false);
    } catch (err) {
      const m = err.response?.data;
      toast.error(typeof m === 'string' ? m : 'حدث خطأ أثناء حذف القميص');
    }
  };

  return (
    <div
      className="flex flex-col rounded-xl overflow-hidden bg-[#111] shadow-lg border-2 border-amber-400"
      style={{ width: 350, minHeight: 280 }}
    >
      <div
        className="relative flex-1 min-h-[240px]"
        onClick={embedded ? () => onOpen?.(tshirt.id) : undefined}
        role={embedded ? 'button' : undefined}
        tabIndex={embedded ? 0 : undefined}
        onKeyDown={
          embedded
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') onOpen?.(tshirt.id);
              }
            : undefined
        }
      >
        <Model {...modelProps} />
      </div>

      {dashboard && owner && (
        <div className="flex items-center gap-2 px-3 py-2 border-t border-white/10 bg-black/40">
          <ProfileAvatar
            icon={owner.profileAvatarIcon}
            color={owner.profileAvatarColor}
            size={36}
            initial={owner.username}
            className="ring-1 ring-white/20"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white truncate">{owner.username}</p>
            <p className="text-xs text-gray-400 truncate">صاحب التصميم</p>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 px-3 py-2 border-t border-white/10">
        <div className="min-w-0 flex-1">
          {!dashboard && owner?.username && (
            <p className="text-xs text-gray-400 truncate mb-0.5">@{owner.username}</p>
          )}
          <p className="text-sm text-gray-300 truncate">
            {tshirt.name || tshirt.number || 'T-Shirt'}
          </p>
        </div>

        {dashboard && (
          <div className="flex items-center gap-2 shrink-0">
            {showLike && (
              <button
                type="button"
                onClick={toggleLike}
                disabled={busy}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  liked
                    ? 'bg-rose-600 text-white hover:bg-rose-700'
                    : 'bg-white/10 text-gray-200 hover:bg-white/20'
                } disabled:opacity-50`}
              >
                <span>{liked ? '♥' : '♡'}</span>
                {showLikeCountInButton && likes > 0 && <span className="text-xs">{likes}</span>}
              </button>
            )}
            <button
              type="button"
              onClick={embedded ? () => onComment?.(tshirt.id) : () => setCommentOpen(true)}
              className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium bg-white/10 text-gray-200 hover:bg-white/20 transition-all"
            >
              <span>💬</span>
              <span>تعليق</span>
            </button>
            {isOwn && onDelete && (
              <button
                type="button"
                onClick={() => setDeleteConfirmOpen(true)}
                disabled={isDeleting}
                className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium bg-red-600 text-white hover:bg-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{isDeleting ? '⏳' : '🗑'}</span>
                <span>{isDeleting ? 'جاري الحذف...' : 'حذف'}</span>
              </button>
            )}
            {!isOwn && (
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen((o) => !o);
                  }}
                  className="rounded-full px-3 py-1.5 text-xs font-medium bg-white/10 text-gray-200 hover:bg-white/20 transition-all"
                  aria-label="المزيد"
                >
                  ···
                </button>
                {menuOpen && (
                  <div className="absolute bottom-full right-0 mb-1 w-52 rounded-lg bg-gray-900 border border-white/10 shadow-xl z-20 py-1 text-right">
                    <button
                      type="button"
                      className="block w-full px-3 py-2 text-xs text-gray-100 hover:bg-white/10"
                      onClick={openOfferFromMenu}
                    >
                      تقديم عرض شراء أولي
                    </button>
                    <button
                      type="button"
                      className="block w-full px-3 py-2 text-xs text-gray-100 hover:bg-white/10"
                      onClick={openPrivateChat}
                    >
                      التواصل في الخاص
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {commentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" role="dialog">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[80vh] flex flex-col shadow-xl">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-semibold text-gray-900">التعليقات</h3>
              <button
                type="button"
                className="text-gray-500 hover:text-gray-800"
                onClick={() => setCommentOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {loadingComments ? (
                <p className="text-sm text-gray-500">جاري التحميل…</p>
              ) : comments.length === 0 ? (
                <p className="text-sm text-gray-500">لا توجد تعليقات بعد.</p>
              ) : (
                comments.map((c) => (
                  <div key={c.id} className="border-b border-gray-100 pb-2">
                    <div className="flex items-center gap-2 mb-1">
                      <ProfileAvatar
                        icon={c.author?.profileAvatarIcon}
                        color={c.author?.profileAvatarColor}
                        size={28}
                        initial={c.author?.username}
                      />
                      <span className="text-sm font-medium text-gray-800">
                        {c.author?.username}
                      </span>
                      {Number(c.author?.id) === Number(user?.id) && (
                        <div className="flex items-center gap-1 ml-auto">
                          <button
                            type="button"
                            onClick={() => deleteComment(Number(c.id))}
                            className="text-xs text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50 transition-colors"
                          >
                            حذف
                          </button>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{c.content}</p>
                  </div>
                ))
              )}
            </div>
            <form onSubmit={submitComment} className="p-4 border-t flex gap-2">
              <input
                className="flex-1 border rounded-lg px-3 py-2 text-sm"
                placeholder="اكتب تعليقاً…"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
              >
                إرسال
              </button>
            </form>
          </div>
        </div>
      )}

      {offerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl text-right">
            <h3 className="font-semibold text-gray-900 mb-2">عرض شراء أو مقايضة</h3>
            <p className="text-xs text-gray-500 mb-4 leading-relaxed">
              يجب تحديد مبلغ على المحفظة، أو قميص واحد أو أكثر من ملكك للمقايضة، أو الجمع بينهما.
            </p>
            <form onSubmit={submitOffer} className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">
                  المبلغ من المحفظة (اختياري)
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                  value={offerPrice}
                  onChange={(e) => setOfferPrice(e.target.value)}
                  placeholder="مثال: 99.50 د.م."
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">
                  مقايضة بقمائصك (اختياري)
                </label>
                <div className="border rounded-lg max-h-40 overflow-y-auto divide-y divide-gray-100 bg-gray-50">
                  {myTshirts.filter((t) => t.id !== tshirt.id).length === 0 ? (
                    <p className="text-xs text-gray-500 p-3">لا توجد قمصان أخرى في حسابك للمقايضة.</p>
                  ) : (
                    myTshirts
                      .filter((t) => t.id !== tshirt.id)
                      .map((t) => (
                        <label
                          key={t.id}
                          className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer hover:bg-white"
                        >
                          <input
                            type="checkbox"
                            checked={barterIds.includes(t.id)}
                            onChange={() => toggleBarter(t.id)}
                            className="rounded border-gray-300"
                          />
                          <span className="truncate">
                            #{t.id}
                            {(t.name || t.number) && (
                              <span className="text-gray-600">
                                {' '}
                                · {t.name || t.number}
                              </span>
                            )}
                          </span>
                        </label>
                      ))
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">رسالة (اختياري)</label>
                <textarea
                  className="w-full border rounded-lg px-3 py-2 text-sm min-h-[80px]"
                  value={offerMessage}
                  onChange={(e) => setOfferMessage(e.target.value)}
                  placeholder="ملاحظات للبائع…"
                />
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  className="px-4 py-2 text-sm text-gray-600"
                  onClick={() => {
                    setOfferOpen(false);
                    setBarterIds([]);
                  }}
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={offerBusy}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
                >
                  إرسال العرض
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl max-w-sm w-full p-6 shadow-xl text-right animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <span className="text-2xl">🗑</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">تأكيد الحذف</h3>
                <p className="text-sm text-gray-500">هل أنت متأكد من حذف هذا القميص؟</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              سيتم حذف القميص وجميع التعليقات والإعجابات والعروض المرتبطة به بشكل نهائي. لا يمكن التراجع عن هذا الإجراء.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setDeleteConfirmOpen(false)}
                disabled={isDeleting}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isDeleting ? (
                  <>
                    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    جاري الحذف...
                  </>
                ) : (
                  'نعم، احذف'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchAdminContactById, updateContactStatusApi, updateContactNotesApi, replyContactApi } from '../services/adminApi';
import { AdminPageLoader } from '../components/AdminPageLoader';
import { StatusBadge } from '../components/StatusBadge';
import { HiArrowLeft, HiPaperAirplane, HiBookmark } from 'react-icons/hi';
import toast from 'react-hot-toast';

export const ContactDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adminNotes, setAdminNotes] = useState('');
  const [replySubject, setReplySubject] = useState('');
  const [replyMessage, setReplyMessage] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

  useEffect(() => {
    const loadContact = async () => {
      try {
        const res = await fetchAdminContactById(id);
        if (res?.success) {
          setContact(res.data);
          setAdminNotes(res.data.adminNotes || '');
          setReplySubject(`Re: ${res.data.subject || 'Portfolio Enquiry'}`);
        }
      } catch (err) {
        toast.error('Failed to load contact enquiry.');
      } finally {
        setLoading(false);
      }
    };
    loadContact();
  }, [id]);

  const handleStatusChange = async (status) => {
    try {
      const res = await updateContactStatusApi(id, status);
      if (res?.success) {
        setContact(res.data);
        toast.success(`Status updated to ${status}.`);
      }
    } catch (err) {
      toast.error('Failed to update status.');
    }
  };

  const handleSaveNotes = async () => {
    try {
      const res = await updateContactNotesApi(id, adminNotes);
      if (res?.success) {
        toast.success('Internal notes saved.');
      }
    } catch (err) {
      toast.error('Failed to save notes.');
    }
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyMessage) {
      toast.error('Reply message cannot be empty.');
      return;
    }

    setSendingReply(true);
    try {
      const res = await replyContactApi(id, { replySubject, replyMessage });
      if (res?.success) {
        toast.success(`Reply sent to ${contact.email} successfully!`);
        setContact((prev) => ({ ...prev, status: 'replied' }));
        setReplyMessage('');
      }
    } catch (err) {
      toast.error(err.message || 'Failed to send reply email.');
    } finally {
      setSendingReply(false);
    }
  };

  if (loading) return <AdminPageLoader />;
  if (!contact) return <div className="p-8 text-center text-red-500 font-bold">Contact Enquiry Not Found.</div>;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/admin/contacts')}
          className="inline-flex items-center gap-2 text-xs font-bold text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text"
        >
          <HiArrowLeft className="w-4 h-4" />
          Back to Enquiries
        </button>

        <div className="flex items-center gap-3">
          <select
            value={contact.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="px-4 py-2 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-xs font-semibold"
          >
            <option value="new">Mark as New</option>
            <option value="read">Mark as Read</option>
            <option value="replied">Mark as Replied</option>
            <option value="archived">Mark as Archived</option>
            <option value="spam">Mark as Spam</option>
          </select>

          <StatusBadge status={contact.status} />
        </div>
      </div>

      {/* Message Card */}
      <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-light-border/60 dark:border-dark-border/60 pb-4">
          <div>
            <h1 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
              {contact.subject}
            </h1>
            <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
              From: <strong className="text-light-text dark:text-dark-text">{contact.name}</strong> ({contact.email})
            </p>
          </div>

          <div className="text-right text-xs text-light-muted dark:text-dark-muted">
            <p>Project Type: <strong className="text-accent-primary">{contact.projectType}</strong></p>
            <p>{new Date(contact.createdAt).toLocaleString()}</p>
          </div>
        </div>

        {/* Message Body */}
        <div className="p-5 rounded-2xl bg-light-bg dark:bg-dark-bg border border-light-border/60 dark:border-dark-border/60">
          <p className="text-sm text-light-text dark:text-dark-text leading-relaxed whitespace-pre-wrap">
            {contact.message}
          </p>
        </div>

        {/* Internal Admin Notes */}
        <div className="space-y-2 pt-2 border-t border-light-border/60 dark:border-dark-border/60">
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-500">
              <HiBookmark className="w-4 h-4" />
              Private Internal Admin Notes (Not sent in emails)
            </label>

            <button
              onClick={handleSaveNotes}
              className="text-xs font-bold text-accent-primary hover:underline"
            >
              Save Notes
            </button>
          </div>

          <textarea
            rows={3}
            value={adminNotes}
            onChange={(e) => setAdminNotes(e.target.value)}
            placeholder="Add confidential notes, client budgets, or discussion logs..."
            className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
          />
        </div>

      </div>

      {/* Email Reply Form */}
      <div className="p-6 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-4">
        <h2 className="font-display font-bold text-lg text-light-text dark:text-dark-text">
          Dispatch Email Reply to {contact.email}
        </h2>

        <form onSubmit={handleSendReply} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Subject</label>
            <input
              type="text"
              required
              value={replySubject}
              onChange={(e) => setReplySubject(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-light-text dark:text-dark-text">Reply Body Message *</label>
            <textarea
              required
              rows={5}
              value={replyMessage}
              onChange={(e) => setReplyMessage(e.target.value)}
              placeholder="Write your email response to the client..."
              className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={sendingReply}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-accent-primary text-white font-bold text-xs shadow-lg shadow-accent-primary/30 disabled:opacity-50"
          >
            <HiPaperAirplane className="w-4 h-4" />
            {sendingReply ? 'Dispatching Email...' : 'Send Reply Email'}
          </button>
        </form>
      </div>

    </div>
  );
};

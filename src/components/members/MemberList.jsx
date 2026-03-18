// src/components/members/MembersList.jsx
import React, { useState, useEffect } from 'react';
import { Users, UserPlus, MoreVertical, X, Loader2 } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const MembersList = ({ projectId }) => {
  const [members, setMembers] = useState([]);
  const [creator, setCreator] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('MEMBER');
  const [inviting, setInviting] = useState(false);

  const fetchProject = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) return;

      const response = await axios.get(`https://smartcollab-backend.onrender.com/api/projects/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const project = response.data.project;
      setMembers(project.members || []);
      setCreator(project.creator);

      // Decode current user ID from JWT
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setCurrentUserId(payload.userId);
      } catch (e) {
        setCurrentUserId(null);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load members');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) fetchProject();
  }, [projectId]);

  const handleInvite = async () => {
    if (!inviteEmail.trim()) {
      toast.error('Please enter an email address');
      return;
    }

    setInviting(true);
    try {
      const token = localStorage.getItem('authToken');
      await axios.post(
        `https://smartcollab-backend.onrender.com/api/projects/${projectId}/invite`,
        { email: inviteEmail.trim(), role: inviteRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success('Invitation sent successfully!');
      setShowInvite(false);
      setInviteEmail('');
      setInviteRole('MEMBER');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send invitation');
    } finally {
      setInviting(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return '??';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getDisplayName = (member) => {
    if (currentUserId && member.id === currentUserId) {
      return 'You';
    }
    return member.name;
  };

  const canInvite = () => {
    if (!currentUserId || !creator) return false;

    // Creator always can invite
    if (creator.id === currentUserId) return true;

    // Or any member with ADMIN role
    const currentMember = members.find(m => m.id === currentUserId);
    return currentMember?.role === 'ADMIN';
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-center py-12 flex-col gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-black" />
          <p className="text-gray-600">Loading team members...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-gray-700" />
          <h2 className="text-xl font-semibold text-gray-900">Team Members</h2>
          <span className="text-sm text-gray-500">({members.length})</span>
        </div>

        {canInvite() && (
          <button
            onClick={() => setShowInvite(true)}
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition text-sm font-medium"
          >
            <UserPlus className="w-4 h-4" />
            Invite
          </button>
        )}
      </div>

      <div className="space-y-3">
        {members.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No members yet.</p>
        ) : (
          members.map((member) => (
            <div key={member.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-sm font-medium text-gray-700">
                  {getInitials(getDisplayName(member))}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{getDisplayName(member)}</p>
                  <p className="text-sm text-gray-500">{member.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                  member.role === 'ADMIN'
                    ? 'bg-purple-100 text-purple-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {member.role === 'ADMIN' ? 'Admin' : 'Member'}
                </span>

                <button className="p-1 hover:bg-gray-200 rounded">
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Invite Modal */}
      {showInvite && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900">Invite Team Member</h3>
              <button onClick={() => setShowInvite(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="colleague@company.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="MEMBER">Member</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowInvite(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleInvite}
                disabled={inviting}
                className="px-4 py-2 text-sm font-medium text-white bg-black hover:bg-gray-800 rounded-lg disabled:opacity-50 flex items-center gap-2"
              >
                {inviting && <Loader2 className="w-4 h-4 animate-spin" />}
                Send Invitation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MembersList;
import type { User } from '@supabase/supabase-js'

interface UserProfileProps {
  user: User
  onSignOut: () => void
}

function UserProfile({ user, onSignOut }: UserProfileProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-3">
        {user.user_metadata.avatar_url && (
          <img
            src={user.user_metadata.avatar_url}
            alt="프로필"
            className="w-10 h-10 rounded-full"
          />
        )}
        <div>
          <p className="font-medium text-gray-900">
            {user.user_metadata.full_name || user.email}
          </p>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
      </div>
      <button
        onClick={onSignOut}
        className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
      >
        로그아웃
      </button>
    </div>
  )
}

export default UserProfile

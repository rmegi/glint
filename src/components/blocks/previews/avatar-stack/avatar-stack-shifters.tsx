import { useState } from 'react'
const softText = 'preview-copy'

const titleText = 'preview-title'

const avatarMembers = [
  { id: '1', initials: 'AL', name: 'Ari Levi' },
  { id: '2', initials: 'DN', name: 'Dana Noor' },
  { id: '3', initials: 'RN', name: 'Roi Niv' },
  { id: '4', initials: 'TM', name: 'Tamar M' },
]

export const AvatarStackShifters = () => {
  const [activeMemberId, setActiveMemberId] = useState('1')
  const activeMemberName = avatarMembers.find((member) => member.id === activeMemberId)?.name ?? 'Unknown'

  return (
    <div className="grid gap-3">
      <h3 className={titleText}>Avatar Stack</h3>
      <div className="flex gap-2">
        {avatarMembers.map((member) => (
          <button
            className={`h-9 w-9 rounded-full border text-xs font-bold ${
              activeMemberId === member.id
                ? 'preview-surface-active'
                : 'preview-surface-inactive'
            }`}
            key={member.id}
            onClick={() => setActiveMemberId(member.id)}
            type="button"
          >
            {member.initials}
          </button>
        ))}
      </div>
      <p className={softText}>Selected member: {activeMemberName}</p>
    </div>
  )
}

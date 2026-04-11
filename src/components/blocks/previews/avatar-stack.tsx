import { useState } from 'react'
const softText = 'text-sm text-[rgba(96,75,68,0.78)] dark:text-[rgba(203,214,226,0.76)]'

const titleText = 'text-lg font-semibold tracking-tight text-[rgba(67,50,44,0.94)] dark:text-[rgba(231,237,244,0.9)]'

const avatarMembers = [
  { id: '1', initials: 'AL', name: 'Ari Levi' },
  { id: '2', initials: 'DN', name: 'Dana Noor' },
  { id: '3', initials: 'RN', name: 'Roi Niv' },
  { id: '4', initials: 'TM', name: 'Tamar M' },
]

export const AvatarStackPreview = () => {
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
                ? 'border-[rgba(233,214,202,0.6)] bg-[rgba(245,234,226,0.58)] text-[rgba(73,55,49,0.9)] dark:border-[rgba(186,197,211,0.34)] dark:bg-[rgba(48,55,65,0.72)] dark:text-[rgba(233,238,244,0.9)]'
                : 'border-[rgba(233,214,202,0.38)] bg-[rgba(245,234,226,0.38)] text-[rgba(96,75,68,0.76)] dark:border-[rgba(173,184,197,0.24)] dark:bg-[rgba(34,39,47,0.58)] dark:text-[rgba(197,208,220,0.74)]'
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

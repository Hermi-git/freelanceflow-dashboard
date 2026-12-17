import { Camera } from '@phosphor-icons/react';

interface AvatarDisplayProps {
  firstName: string;
  lastName: string;
  avatar?: string;
  onChangePhoto?: () => void;
}

export default function AvatarDisplay({
  firstName,
  lastName,
  avatar,
  onChangePhoto,
}: AvatarDisplayProps) {
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Avatar Circle */}
      <div className="relative group">
        {avatar ? (
          <img
            src={avatar}
            alt={`${firstName} ${lastName}`}
            className="w-24 h-24 rounded-full border-2 border-border object-cover"
          />
        ) : (
          <div className="w-24 h-24 rounded-full border-2 border-border bg-primary flex items-center justify-center">
            <span className="text-3xl font-heading font-semibold text-white">
              {initials}
            </span>
          </div>
        )}
        
        {/* Hover overlay (placeholder) */}
        {onChangePhoto && (
          <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
            <Camera size={24} weight="bold" className="text-white" />
          </div>
        )}
      </div>

      {/* Change Photo Button */}
      {onChangePhoto && (
        <button
          type="button"
          onClick={onChangePhoto}
          className="text-sm text-primary hover:text-primary-dark font-medium transition-colors"
        >
          Change Photo
        </button>
      )}
    </div>
  );
}

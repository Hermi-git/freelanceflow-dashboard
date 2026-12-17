import { Warning } from '@phosphor-icons/react';
import FormInput from '../ui/FormInput';

interface SecuritySectionProps {
  passwords: {
    current: string;
    new: string;
    confirm: string;
  };
  onChange: (field: 'current' | 'new' | 'confirm', value: string) => void;
}

export default function SecuritySection({ passwords, onChange }: SecuritySectionProps) {
  return (
    <div className="space-y-6">
      {/* Warning Notice */}
      <div className="flex gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <Warning size={20} weight="bold" className="text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-medium text-amber-900 mb-1">Password Change Not Functional</p>
          <p className="text-amber-700">
            These password fields are display-only placeholders. Password changes are not saved and do not function in this demo application. No backend authentication is implemented.
          </p>
        </div>
      </div>

      {/* Password Fields (Placeholder Only) */}
      <FormInput
        label="Current Password"
        type="password"
        value={passwords.current}
        onChange={(value) => onChange('current', value)}
        placeholder="Enter current password"
        disabled
        helperText="This field is non-functional"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormInput
          label="New Password"
          type="password"
          value={passwords.new}
          onChange={(value) => onChange('new', value)}
          placeholder="Enter new password"
          disabled
          helperText="This field is non-functional"
        />
        <FormInput
          label="Confirm New Password"
          type="password"
          value={passwords.confirm}
          onChange={(value) => onChange('confirm', value)}
          placeholder="Confirm new password"
          disabled
          helperText="This field is non-functional"
        />
      </div>
    </div>
  );
}

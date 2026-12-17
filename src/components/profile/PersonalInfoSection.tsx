import FormInput from '../ui/FormInput';
import { type UserProfile } from '../../data/mockData';

interface PersonalInfoSectionProps {
  formData: UserProfile;
  onChange: (field: keyof UserProfile, value: string) => void;
  errors?: {
    firstName?: string;
    lastName?: string;
    email?: string;
  };
}

export default function PersonalInfoSection({
  formData,
  onChange,
  errors,
}: PersonalInfoSectionProps) {
  return (
    <div className="space-y-6">
      {/* Name Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormInput
          label="First Name"
          value={formData.firstName}
          onChange={(value) => onChange('firstName', value)}
          required
          placeholder="Enter your first name"
          error={errors?.firstName}
        />
        <FormInput
          label="Last Name"
          value={formData.lastName}
          onChange={(value) => onChange('lastName', value)}
          required
          placeholder="Enter your last name"
          error={errors?.lastName}
        />
      </div>

      {/* Email Field */}
      <FormInput
        label="Email Address"
        type="email"
        value={formData.email}
        onChange={(value) => onChange('email', value)}
        required
        placeholder="your.email@example.com"
        error={errors?.email}
        helperText="Your email is used for account notifications and login"
      />

      {/* Optional Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormInput
          label="Phone Number"
          type="tel"
          value={formData.phone || ''}
          onChange={(value) => onChange('phone', value)}
          placeholder="+1 (555) 000-0000"
          helperText="Optional"
        />
        <FormInput
          label="Company"
          value={formData.company || ''}
          onChange={(value) => onChange('company', value)}
          placeholder="Your company name"
          helperText="Optional"
        />
      </div>

      <FormInput
        label="Role / Title"
        value={formData.role || ''}
        onChange={(value) => onChange('role', value)}
        placeholder="e.g., Business Owner, Freelancer"
        helperText="Optional"
      />
    </div>
  );
}

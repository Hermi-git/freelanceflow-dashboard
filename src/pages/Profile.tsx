import { useEffect, useState } from 'react';
import { CheckCircle } from '@phosphor-icons/react';
import SectionCard from '../components/ui/SectionCard';
import Button from '../components/ui/Button';
import AvatarDisplay from '../components/profile/AvatarDisplay';
import PersonalInfoSection from '../components/profile/PersonalInfoSection';
import SecuritySection from '../components/profile/SecuritySection';
import { currentUser, type UserProfile } from '../data/mockData';

export default function Profile() {
  const [formData, setFormData] = useState<UserProfile>(currentUser);
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: '',
  });
  const [errors, setErrors] = useState<{
    firstName?: string;
    lastName?: string;
    email?: string;
  }>({});
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    document.title = 'Profile - FreelanceFlow';
  }, []);

  // Derive isEdited from formData (no separate state needed)
  const isEdited = 
    formData.firstName !== currentUser.firstName ||
    formData.lastName !== currentUser.lastName ||
    formData.email !== currentUser.email ||
    formData.phone !== currentUser.phone ||
    formData.company !== currentUser.company ||
    formData.role !== currentUser.role;

  const handleFieldChange = (field: keyof UserProfile, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    
    // Clear errors when user types in that field
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePasswordChange = (field: 'current' | 'new' | 'confirm', value: string) => {
    setPasswords((prev) => ({ ...prev, [field]: value }));
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSave = () => {
    // Validate required fields
    const newErrors: typeof errors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // If there are errors, set them and return
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Clear any existing errors
    setErrors({});

    // Mock save - no actual backend persistence
    // In a real application, this would send data to a server
    
    // Show success message
    setShowSuccess(true);

    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  const handleCancel = () => {
    setFormData(currentUser);
    setPasswords({ current: '', new: '', confirm: '' });
    setErrors({});
    setShowSuccess(false);
  };

  const handleChangePhoto = () => {
    alert('Photo upload is a placeholder feature in this demo');
  };

  return (
    <div className="space-y-4 sm:space-y-6 max-w-3xl mx-auto">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground mb-2">
          Profile Settings
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Manage your account information and preferences
        </p>
      </div>

      {/* Profile Section with Avatar */}
      <SectionCard>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <AvatarDisplay
            firstName={formData.firstName}
            lastName={formData.lastName}
            avatar={formData.avatar}
            onChangePhoto={handleChangePhoto}
          />
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-xl font-heading font-semibold text-foreground">
              {formData.firstName} {formData.lastName}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">{formData.email}</p>
            <p className="text-xs text-muted-foreground mt-2">
              Member since {currentUser.joinedDate.toLocaleDateString('en-US', { 
                month: 'long', 
                year: 'numeric' 
              })}
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Personal Information Section */}
      <SectionCard title="Personal Information">
        <PersonalInfoSection
          formData={formData}
          onChange={handleFieldChange}
          errors={errors}
        />
      </SectionCard>

      {/* Security Section (Password Placeholders) */}
      <SectionCard title="Security">
        <SecuritySection
          passwords={passwords}
          onChange={handlePasswordChange}
        />
      </SectionCard>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4">
        <div className="flex items-center gap-2">
          {isEdited && (
            <span className="text-sm text-muted-foreground">
              You have unsaved changes
            </span>
          )}
          {showSuccess && (
            <div className="flex items-center gap-2 text-sm text-green-600">
              <CheckCircle size={18} weight="bold" />
              <span>Changes saved (demo only - not persisted)</span>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="secondary"
            onClick={handleCancel}
            disabled={!isEdited}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSave}
            disabled={!isEdited}
          >
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}

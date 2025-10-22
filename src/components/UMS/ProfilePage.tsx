import React, { useRef, useState } from 'react';

import FileUpload from '../../models/Helper/FileUpload';
import { UsersModel } from '../../models/UMS/UMSModels';
import UploadService from '../../services/Helper/UploadService';
import Swal from 'sweetalert2';
import { serviceUrl } from '../../models/Helper/ConfigConstants';


// Define types for our user data
// type UserProfile = {
//   id: string;
//   firstName: string;
//   lastName:string;
//   email: string;
//   bio: string;
//   avatar: string;
//   location?: string;
//   website?: string;
//   joinDate: string;
// };


// Props type for the component
type ProfilePageProps = {
  user?: UsersModel;
  onUpdateProfile?: (updatedProfile: UsersModel) => void;
};

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<UsersModel>({ ...user });
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);



  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);

      const formData: FileUpload = {
        id: editedUser.id,
        name: "",
        file: file,
        type: "Avatar"
      };


      UploadService.uploadAvatar(formData).then((response: any) => {
          Swal.fire("Image Saved!", "You clicked the button", "success").then((e) => {

          setEditedUser(prev => ({
                ...prev,
                avatar: response.data.data // Make sure this matches your API response
              }));


          });

      }).catch((response: any) => {

      });

      // Handle successful upload
      console.log('File uploaded successfully');


      


    } catch (error) {
      console.error('Error uploading avatar:', error);
      alert('Failed to upload avatar');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditedUser(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    if (onUpdateProfile) {
      onUpdateProfile(editedUser);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser({ ...user });
    setIsEditing(false);
  };

  const handleAvatarClick = () => {
    if (isEditing && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div
          className={`profile-avatar ${isEditing ? 'editable' : ''}`}
          onClick={handleAvatarClick}
        >
          {isUploading ? (
            <div className="avatar-loading">Uploading...</div>
          ) : (
            <img
              src={serviceUrl.replace("api","")+"uploads/avatar/"+editedUser.avatar || '/src/assets/userIcon.png'}
              alt={`${editedUser.firstname}'s avatar`}
            />
          )}
          {isEditing && (
            <div className="avatar-edit">
              <button
                className="edit-button"
                disabled={isUploading}
              >
                {isUploading ? 'Uploading...' : 'Change Photo'}
              </button>
            </div>
          )}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            style={{ display: 'none' }}
          />
        </div>
        <div className="profile-info">
          {isEditing ? (
            <>
              <input
                type="text"
                name="firstName"
                value={editedUser.firstname}
                onChange={handleInputChange}
                className="profile-input"
              />
              <input
                type="text"
                name="lastName"
                value={editedUser.lastname}
                onChange={handleInputChange}
                className="profile-input"
              />
              <input
                type="email"
                name="email"
                value={editedUser.email}
                onChange={handleInputChange}
                className="profile-input"
              />
               <input
                type="phone"
                name="phone"
                value={editedUser.email}
                onChange={handleInputChange}
                className="profile-input"
              />
              <textarea
                name="bio"
                value={editedUser.bio}
                onChange={handleInputChange}
                className="profile-textarea"
                rows={3}
              />
              <input
                type="text"
                name="location"
                value={editedUser.avatar || ''}
                onChange={handleInputChange}
                className="profile-input"
                placeholder="Location"
              />
              <input
                type="text"
                name="website"
                value={editedUser.website || ''}
                onChange={handleInputChange}
                className="profile-input"
                placeholder="Website"
              />
            </>
          ) : (
            <>
              <h1 className="profile-name">{editedUser.firstname}</h1>
              <h1 className="profile-name">{editedUser.lastname}</h1>
              <p className="profile-email">{editedUser.email}</p>
              <p className="profile-email">{editedUser.phone}</p>
              <p className="profile-bio">{editedUser.bio}</p>
              <div className="profile-meta">
                {editedUser.location && (
                  <span className="meta-item">
                    <i className="fas fa-map-marker-alt"></i> {editedUser.location}
                  </span>
                )}
                {editedUser.website && (
                  <span className="meta-item">
                    <i className="fas fa-link"></i>
                    <a href={editedUser.website} target="_blank" rel="noopener noreferrer">
                      {editedUser.website}
                    </a>
                  </span>
                )}
                <span className="meta-item">
                  <i className="fas fa-calendar-alt"></i> Joined {editedUser.joinDate}
                </span>

              </div>
            </>
          )}
        </div>
      </div>


      <div className="profile-actions">
        {isEditing ? (
          <>
            <button onClick={handleSave} className="action-button save-button">
              Save Changes
            </button>
            <button onClick={handleCancel} className="action-button cancel-button">
              Cancel
            </button>
          </>
        ) : (
          <button onClick={() => setIsEditing(true)} className="action-button edit-button">
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Switch,
  Box,
  Typography
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { PermissionAssignmentModel } from '../../models/UMS/UMSModels';

interface PermissionAssignmentDialogProps {
  open: boolean;
  onClose: () => void;
  permissions: PermissionAssignmentModel[];
  groupId: number;
  groupName:string;
  onSave: (updatedPermissions: PermissionAssignmentModel[]) => void;
}

const PermissionAssignmentDialog: React.FC<PermissionAssignmentDialogProps> = ({
  open,
  onClose,
  permissions: initialPermissions,
  groupId,
  groupName,
  onSave
}) => {
  const [permissions, setPermissions] = useState<any[]>([]);
  const [isDirty, setIsDirty] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Reset state when dialog opens
  useEffect(() => {
    if (open) {
      setPermissions(initialPermissions);
      setIsDirty(false);
    }
  }, [open, initialPermissions]);

  const handleToggle = (permissionId: number) => {
    setPermissions(prev =>
      prev.map(p =>
        p.id === permissionId ? { ...p, isAssigned: !p.isAssigned } : p
      )
    );
    setIsDirty(true);
  };


  const handleSave = () => {
    onSave(permissions);
    onClose();
  };

  const handleCancel = () => {
    setPermissions(initialPermissions);
    setIsDirty(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box>
          <Typography variant="h6" component="div">
            Manage Permissions for Group {groupName} #{groupId}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Toggle permissions and click Update to save changes
          </Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent dividers>
        <List>
          {permissions.map(permission => (
            <ListItem key={permission.id}>
              <ListItemText
                primary={permission.name}
                secondary={permission.description}
              />
              <ListItemSecondaryAction>
                {permission.isAssigned ? (
                  <CheckIcon color="success" style={{ marginRight: 16 }} />
                ) : (
                  <CloseIcon color="error" style={{ marginRight: 16 }} />
                )}
                <Switch
                  edge="end"
                  checked={permission.isAssigned}
                  onChange={() => handleToggle(permission.id)}
                />
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      </DialogContent>
      
      <DialogActions>
        <Button onClick={handleCancel} color="secondary">
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          color="primary"
          variant="contained"
          disabled={!isDirty}
        >
          Update Permissions
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PermissionAssignmentDialog;
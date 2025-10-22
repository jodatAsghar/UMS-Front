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
  Typography,
  TextField, // Add TextField for search input
  InputAdornment // For search icon
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search'; // Add search icon
import { PermissionAssignmentModel } from '../../models/UMS/UMSModels';

interface AssignmentDialogProps {
  open: boolean;
  onClose: () => void;
  permissions: PermissionAssignmentModel[];
  groupId: number;
  groupName: string;
  title:string;
  onSave: (updatedPermissions: any[]) => void;
}

const AssignmentDialog: React.FC<AssignmentDialogProps> = ({
  open,
  onClose,
  permissions: initialPermissions,
  groupId,
  groupName,
  title,
  onSave
}) => {
  const [permissions, setPermissions] = useState<any[]>([]);
  const [filteredPermissions, setFilteredPermissions] = useState<any[]>([]); // Filtered list
  const [searchTerm, setSearchTerm] = useState(''); // Search term state
  const [isDirty, setIsDirty] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Reset state when dialog opens
  useEffect(() => {
    if (open) {
      setPermissions(initialPermissions);
      setFilteredPermissions(initialPermissions); // Initialize filtered list
      setIsDirty(false);
      setSearchTerm(''); // Reset search term
    }
  }, [open, initialPermissions]);

  // Filter permissions when search term changes
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredPermissions(permissions);
    } else {
      const filtered = permissions.filter(permission =>
        permission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (permission.description && permission.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredPermissions(filtered);
    }
  }, [searchTerm, permissions]);

  const handleToggle = (permissionId: number) => {
    setPermissions(prev =>
      prev.map(p =>
        p.id === permissionId ? { ...p, isAssigned: !p.isAssigned } : p
      )
    );
    setIsDirty(true);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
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
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Toggle available Options and click Update to save changes
          </Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent dividers>
        {/* Search Bar */}
        <TextField
          fullWidth
          variant="outlined"
          placeholder={`Search ...`}
          value={searchTerm}
          onChange={handleSearchChange}
          margin="normal"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        
        <List>
          {filteredPermissions.length > 0 ? (
            filteredPermissions.map(permission => (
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
            ))
          ) : (
            <Typography variant="body2" color="text.secondary" style={{ padding: 16 }}>
              No results found, matching your search.
            </Typography>
          )}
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
          Update
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AssignmentDialog;
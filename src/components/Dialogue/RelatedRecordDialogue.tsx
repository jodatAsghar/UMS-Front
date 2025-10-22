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

interface RelatedRecordDialogue {
    open: boolean;
    onClose: () => void;
    data: any[];
    groupId: number;
    groupName: string;
    assignTo?: string;
    assignFrom?: string
}

const RelatedRecordDialogue: React.FC<RelatedRecordDialogue> = ({
    open,
    onClose,
    data:initalData,
    groupId,
    groupName,
    assignTo,
    assignFrom
}) => {
    const [data, setData] = useState<any[]>([]);
    const [filteredData, setFilteredData] = useState<any[]>([]); // Filtered list
    const [searchTerm, setSearchTerm] = useState(''); // Search term state
    const [isDirty, setIsDirty] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Reset state when dialog opens
    useEffect(() => {
        if (open) {
            setData(initalData);
            setFilteredData(initalData); // Initialize filtered list
            setIsDirty(false);
            setSearchTerm(''); // Reset search term
        }
    }, [open, initalData]);

    // Filter permissions when search term changes
    useEffect(() => {
        if (searchTerm.trim() === '') {
            setFilteredData(data);
        } else {
            const filtered = data.filter((item:any) =>
                item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()))
            );
            setFilteredData(filtered);
        }
    }, [searchTerm, data]);

    const handleToggle = (permissionId: number) => {
        setData(prev =>
            prev.map(p =>
                p.id === permissionId ? { ...p, isAssigned: !p.isAssigned } : p
            )
        );
        setIsDirty(true);
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    const handleCancel = () => {
        setData(initalData);
        setIsDirty(false);
        onClose();
    };

    return (
        <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
            <DialogTitle>
                <Box>
                    <Typography variant="h6" component="div">
                        View for {assignFrom} for  {assignTo}
                    </Typography>
                    {/* <Typography variant="body2" color="text.secondary">
                        Toggle {assignFrom} and click Update to save changes
                    </Typography> */}
                </Box>
            </DialogTitle>

            <DialogContent dividers>
                {/* Search Bar */}
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder={`Search ${assignFrom}...`}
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
                    {data.length > 0 ? (
                        filteredData.map(item => (
                            <ListItem key={item.id}>
                                <ListItemText
                                    primary={item.name}
                                    secondary={item.description}
                                />
                            </ListItem>
                        ))
                    ) : (
                        <Typography variant="body2" color="text.secondary" style={{ padding: 16 }}>
                            No {assignFrom} found matching your search.
                        </Typography>
                    )}
                </List>
            </DialogContent>

            <DialogActions>
                <Button onClick={handleCancel} color="secondary">
                    Cancel
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default RelatedRecordDialogue;
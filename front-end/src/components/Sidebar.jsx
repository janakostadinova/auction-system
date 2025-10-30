import React from 'react';
import { List, ListItem, ListItemText, Divider, Typography, Paper } from '@mui/material';

const Sidebar = ({ categories, onSelectCategory }) => {
  return (
    <Paper
      elevation={3}
      style={{
        height: '90%',
        width: 250,
        padding: 16,
        marginTop: 16,
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Typography
        variant="h6"
        style={{
          marginBottom: 16,
          fontWeight: 600
        }}
      >
        Filter by:
      </Typography>
      <List>
        {categories.map((category) => (
          <React.Fragment key={category.id}>
            <ListItem
              button
              onClick={() => onSelectCategory(category.id)}
              style={{
                borderRadius: 8,
                marginBottom: 8,
                '&:hover': {
                  backgroundColor: '#f5f5f5'
                }
              }}
            >
              <ListItemText
                primary={category.name}
                primaryTypographyProps={{
                  style: {
                    fontWeight: 500
                  }
                }}
              />
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </Paper>
  );
};

export default Sidebar;

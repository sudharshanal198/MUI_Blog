import { Badge, Box, Divider, IconButton, Toolbar, Typography } from '@mui/material'
import React from 'react'
import ListIcon from '@mui/icons-material/List';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import AdsClickIcon from '@mui/icons-material/AdsClick';

const Header = () => {
    const [open, setOpen] = React.useState(false);
    
      const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
      };
        const DrawerList = (
          <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
            <List>
              {['Inbox', 'Skill', 'Send message', 'Drafts'].map((text, index) => (
                <ListItem key={text} disablePadding>
                  <ListItemButton>
                    <ListItemIcon>
                      {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                    </ListItemIcon>
                    <ListItemText primary={text} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
            <Divider />
            <List>
              {['Blogs', 'Trash', 'Spam'].map((text, index) => (
                <ListItem key={text} disablePadding>
                  <ListItemButton>
                    <ListItemIcon>
                      {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                    </ListItemIcon>
                    <ListItemText primary={text} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        );
      
  return (
    <>
    <Toolbar>
        <IconButton >
            <ListIcon onClick={toggleDrawer(true)} startIcon={<AdsClickIcon />}/>
        </IconButton>
        {/* sx is a inline stylesheet that align the spaces properly */}
        <Typography sx={{flexGrow:1}}  variant='h6'>SkillSwap Blogs</Typography>

        <IconButton color='inherit'>
            <NotificationsActiveIcon />
            {/* badgeContent is for displaying numbers on icon */}
            <Badge badgeContent={4} color='success' ></Badge>
        </IconButton>

        <IconButton color='inherit'>
           <AccountCircleIcon />
        </IconButton>

    </Toolbar>
   

    <Divider />

    <Toolbar sx={{fontSize: 20,justifyContent:'center', textTransform:'uppercase'}}>
        Express your Skill Info as blog here in SS blogs
    </Toolbar>
   <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>


    </>
    
  )
}

export default Header

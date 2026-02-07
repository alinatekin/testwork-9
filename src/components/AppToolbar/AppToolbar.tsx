import {AppBar, Box, Button, Toolbar, Typography, Container} from "@mui/material";
import {NavLink} from "react-router-dom";

const AppToolbar = () => {
    return (
        <Box sx={{ mb: 4 }}>
            <AppBar position="static">
                <Container maxWidth="lg">
                    <Toolbar disableGutters>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            <NavLink to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
                                Finance Tracker
                            </NavLink>
                        </Typography>
                        <Button color="inherit" component={NavLink} to="/categories">
                            Categories
                        </Button>
                        <Button color="inherit">
                            Add
                        </Button>
                    </Toolbar>
                </Container>
            </AppBar>
        </Box>
    );
};

export default AppToolbar;
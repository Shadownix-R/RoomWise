import {Box} from "lucide-react";
import Button from "./ui/Button";
import {useOutletContext} from "react-router";

const Navbar = () => {
    const { isSignedIn, userName, signIn, signOut } = useOutletContext<AuthContext>()

    const handleAuthClick = async () => {
        if (isSignedIn) {
            try {
                await signOut();
            } catch (e) {
                console.error(`Puter sign out failed: ${e}`);
            }

            return;
        }

        try{
            await signIn();
        }catch(e) {
            console.error(`Puter sign in failed: ${e}`);
        }
    };

    return (
        <header className="navbar">
            <nav className="inner">
                <div className="left">
                    <div className="brand">
                        <Box className="logo" />

                        <span className="name">
                            RoomWise
                        </span>
                    </div>
                    <ul className="links">
                        <a href="/">Product</a>
                        <a href="/about">Pricing</a>
                        <a href="/contact">Community</a>
                        <a href="/contact">Enterprise</a>
                    </ul>
                </div>
                <div className="actions">
                    {isSignedIn ? (
                        <>
                        <span className="greetings">
                            {userName ? `Hi, ${userName}`:'Signed in'}
                        </span>

                            <Button size="md" onClick={handleAuthClick} className="btn">
                                Log out
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button onClick={handleAuthClick} size="md" variant="ghost">
                                Log in
                            </Button>
                            <a href="#upload" className="cta">Get Started</a>
                        </>
                    )}



                </div>
            </nav>
        </header>
    )
}
export default Navbar

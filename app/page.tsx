// const NEST_API = process.env.NEST_API!;

export default function Home() {
    // const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');

    // const [user, setUser] = useState<User | null>(null);

    // const submit = async () => {
    //     const res = await fetch(`api/auth/login`, {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json',
    //         },
    //         body: JSON.stringify({ email, password }),
    //     });

    //     if (res.ok) {
    //         const { access_token, user } = await res.json();
    //         console.log('TOKEN: ', access_token);
    //         console.log('USER DATA: ', user);
    //         setUser(user);
    //     }
    // };
    // const logout = async () => {
    //     const res = await fetch(`/api/auth/logout`, {
    //         method: 'POST',
    //         credentials: 'include',
    //     });

    //     if (res.ok) {
    //         const { message } = await res.json();
    //         alert(message);
    //         setUser(null);
    //     }
    // };

    // useEffect(() => {
    //     const getUser = async () => {
    //         const res = await fetch(`http://localhost:3000/auth/me`, {
    //             method: 'GET',
    //             credentials: 'include',
    //         });
    //         if (res.ok) {
    //             const data = await res.json();
    //             console.log('USER DATA: ', data);
    //             setUser(data);
    //         } else {
    //             console.log('NO USER::::::');
    //         }
    //     };
    //     getUser();
    // }, []);

    return (
        <div className="min-h-screen p-20 space-y-20">
            {/* {!user && (
                <form className="flex flex-col gap-4">
                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        type="email"
                    />
                    <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        type="password"
                    />
                    <button
                        className="w-fit rounded-full bg-blue-700 hover:bg-blue-800 px-10 py-2 cursor-pointer"
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            submit();
                        }}
                    >
                        Log in
                    </button>
                </form>
            )}
            {user && (
                <div className="space-y-4">
                    <h1>Logged in User</h1>
                    <p>ID: {user.id}</p>
                    <p>Username: {user.username}</p>
                    <p>Email: {user.email}</p>
                    <p>Role: {user.role}</p>
                    <button
                        className="w-fit rounded-full bg-blue-700 hover:bg-blue-800 px-4 py-2 cursor-pointer"
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            logout();
                        }}
                    >
                        Log out
                    </button>
                </div>
            )} */}
            Welcome Back
        </div>
    );
}

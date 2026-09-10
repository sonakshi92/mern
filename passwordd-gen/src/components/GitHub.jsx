import React, { useEffect, useState } from "react";


function GitHub() {
const [data, setData] = useState(null);

    useEffect( () => {
        fetch("https://api.github.com/users/sonakshi92")
        .then((response) => response.json())
        .then((data) => {
            setData(data);
            // console.log(data);
        })
    },[])
    return(
        <>
        <h1 className="text-3xl font-bold mb-4">GitHub Profile : {data?.followers}</h1>
        <h1 className="text-3xl font-bold mb-4">GitHub User Name : {data?.login}</h1>
        <img className="rounded-full" width="120" height="120" src={data?.avatar_url} alt="Avatar" />
        
        </>
    )
}
export default GitHub;
// const PROFILE_URL = "https://api.github.com/users/sonakshi92";

// export default function GitHub() {
// 	const [profile, setProfile] = useState(null);
// 	const [loading, setLoading] = useState(true);
// 	const [error, setError] = useState("");

// 	useEffect(() => {
// 		const loadProfile = async () => {
// 			try {
// 				const response = await fetch(PROFILE_URL);
//                 // console.log(response);
// 				if (!response.ok) throw new Error("Unable to load GitHub profile.");
// 				setProfile(await response.json());
// 			} catch (err) {
// 				setError(err.message);
// 			} finally {
// 				setLoading(false);
// 			}
// 		};

// 		loadProfile();
// 	}, []);

// 	if (loading) return <p>Loading GitHub profile...</p>;
// 	if (error) return <p role="alert">{error}</p>;

// 	return (
// 		<section aria-label="GitHub profile">
// 			<img
// 				src={profile.avatar_url}
// 				alt={`${profile.login}'s avatar`}
// 				width="120"
// 				height="120"
// 				style={{ borderRadius: "50%" }}
// 			/>
// 			<h2>{profile.name || profile.login}</h2>
// 			{profile.bio && <p>{profile.bio}</p>}
// 			<p>
// 				{profile.public_repos} public repositories · {profile.followers} followers
// 			</p>
// 			<a href={profile.html_url} target="_blank" rel="noreferrer">
// 				View GitHub profile
// 			</a>
// 		</section>
// 	);
// }

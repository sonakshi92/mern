import React from "react";
import { useContext } from "react";
import ContextApi from "./ContextApi";

const Profile = () => {
	const { user } = useContext(ContextApi);
	const email = user.email || "Not available";
	const password = user.password || "Not available";

	return (
		<main>
			<h1>Profile</h1>
			<p>
				<strong>Email:</strong> {email}
			</p>
			<p>
				<strong>Password:</strong> {password}
			</p>
		</main>
	);
};

export default Profile;

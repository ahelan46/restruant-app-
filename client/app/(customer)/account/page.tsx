"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
 BadgeCheck,
 Bell,
 Camera,
 KeyRound,
 Mail,
 Moon,
 Phone,
 ShieldCheck,
 Sun,
 User,
 Users,
 Award,
 Gift,
 Crown
} from "lucide-react";
import { toast } from "react-hot-toast";

import { authService, getMediaUrl, getUserAvatarUrl } from "../../lib/authService";

type ProfileForm = {
 full_name: string;
 first_name: string;
 last_name: string;
 email: string;
 phone: string;
 username: string;
 profile_image: string | null;
 current_password: string;
 new_password: string;
 confirm_password: string;
 dark_mode: boolean;
 notifications: boolean;
 language: string;
};

const preferenceStorageKey = "pos_profile_preferences";
const iconClass = "h-4 w-4";
const fieldShellClass =
	"field-shell flex items-center gap-2 rounded-xl border border-gray-800 bg-gray-950 px-4 py-3 transition-all focus-within:border-amber-500/50 focus-within:ring-1 focus-within:ring-amber-500/50 shadow-inner";
const fieldInputClass =
	"w-full min-w-0 appearance-none border-0 bg-transparent text-sm font-medium text-white outline-none placeholder:text-gray-600 focus:outline-none focus:ring-0 disabled:text-gray-500 disabled:cursor-not-allowed";
const fieldSelectClass =
	"w-full min-w-0 appearance-none border-0 bg-transparent text-sm font-medium text-white outline-none focus:outline-none focus:ring-0 disabled:text-gray-500 disabled:cursor-not-allowed [&>option]:bg-gray-900";

function splitName(fullName: string) {
 const parts = fullName.trim().split(/\s+/).filter(Boolean);
 return {
	first_name: parts[0] || "",
	last_name: parts.slice(1).join(" "),
 };
}

function buildFullName(firstName: string, lastName: string) {
 return [firstName, lastName].filter(Boolean).join(" ").trim();
}

function getInitials(name: string) {
 return name
	.split(/\s+/)
	.filter(Boolean)
	.slice(0, 2)
	.map((part) => part.charAt(0).toUpperCase())
	.join("") || "U";
}

export default function AccountProfilePage() {
 const [isLoading, setIsLoading] = useState(true);
 const [isSaving, setIsSaving] = useState(false);
 const [isEditing, setIsEditing] = useState(false);
 const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
 const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);
 const [removeProfileImage, setRemoveProfileImage] = useState(false);
 const [googlePictureUrl, setGooglePictureUrl] = useState<string | null>(null);
 const imageInputRef = useRef<HTMLInputElement | null>(null);
 const [profile, setProfile] = useState<ProfileForm>({
	full_name: "",
	first_name: "",
	last_name: "",
	email: "",
	phone: "",
	username: "",
	 profile_image: null,
	current_password: "",
	new_password: "",
	confirm_password: "",
	dark_mode: false,
	notifications: true,
	language: "English",
 });

 useEffect(() => {
	let cancelled = false;

	async function loadProfile() {
	 const profileResult = await authService.getProfile();
	 if (cancelled) return;

	 if (!profileResult.success) {
		toast.error(profileResult.error || "Unable to load profile");
		setIsLoading(false);
		return;
	 }

	 const user = profileResult.data;
	 const storedPreferences = (() => {
		if (typeof window === "undefined") return null;
		try {
		 const raw = window.localStorage.getItem(preferenceStorageKey);
		 return raw ? JSON.parse(raw) : null;
		} catch {
		 return null;
		}
	 })();

	 const firstName = user?.first_name || "";
	 const lastName = user?.last_name || "";
	 const fullName = buildFullName(firstName, lastName);

	 setProfile((prev) => ({
		...prev,
		full_name: fullName,
		first_name: firstName,
		last_name: lastName,
		email: user?.email || "",
		phone: user?.mobile || "",
		username: user?.email?.split("@")[0] || user?.mobile || "",
		profile_image: user?.profile_image || null,
		dark_mode: storedPreferences?.dark_mode ?? false,
		notifications: storedPreferences?.notifications ?? true,
		language: storedPreferences?.language || "English",
	 }));

	 setGooglePictureUrl(user?.picture || null);
	 setProfileImagePreview(getUserAvatarUrl(user));
	 setRemoveProfileImage(false);

	 setIsLoading(false);
	}

	loadProfile();

	return () => {
	 cancelled = true;
	};
 }, []);

 const initials = useMemo(() => getInitials(profile.full_name || profile.email || profile.phone), [profile.full_name, profile.email, profile.phone]);

 const updateField = <K extends keyof ProfileForm>(field: K, value: ProfileForm[K]) => {
	setProfile((prev) => ({ ...prev, [field]: value }));
 };

 const handleProfileImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
	const file = event.target.files?.[0];
	if (!file) {
		return;
	}

	if (!file.type.startsWith("image/")) {
		toast.error("Please choose a valid image file");
		event.target.value = "";
		return;
	}

	if (file.size > 2 * 1024 * 1024) {
		toast.error("Image must be 2MB or smaller");
		event.target.value = "";
		return;
	}

	setRemoveProfileImage(false);
	setProfileImageFile(file);
	setProfileImagePreview((currentPreview) => {
		if (currentPreview?.startsWith("blob:")) {
			URL.revokeObjectURL(currentPreview);
		}
		return URL.createObjectURL(file);
	});
	setIsEditing(true);
 };

 const openProfileImagePicker = () => {
	imageInputRef.current?.click();
 };

 const handleCancel = () => {
	setIsEditing(false);
	setProfileImageFile(null);
	window.location.reload();
 };

 const handleSave = async () => {
	setIsSaving(true);

	const passwordFieldsFilled =
		profile.current_password.trim() ||
		profile.new_password.trim() ||
		profile.confirm_password.trim();

	if (passwordFieldsFilled) {
		if (!profile.current_password.trim() || !profile.new_password.trim() || !profile.confirm_password.trim()) {
			setIsSaving(false);
			toast.error("Fill in all password fields before saving");
			return;
		}

		const passwordResult = await authService.changePassword(
			profile.current_password,
			profile.new_password,
			profile.confirm_password,
		);

		if (!passwordResult.success) {
			setIsSaving(false);
			toast.error(passwordResult.error || "Unable to change password");
			return;
		}
	}

	const { first_name, last_name } = splitName(profile.full_name || `${profile.first_name} ${profile.last_name}`);

	// Build FormData so profile_image file can be included
	const payload = new FormData();
	payload.append("first_name", first_name);
	payload.append("last_name", last_name);
	payload.append("email", profile.email);
	payload.append("mobile", profile.phone);
	if (profileImageFile) {
	 payload.append("profile_image", profileImageFile);
	}
	if (removeProfileImage) {
	 payload.append("remove_profile_image", "true");
	}

	const result = await authService.updateProfile(payload);
	if (!result.success) {
	 setIsSaving(false);
	 toast.error(result.error || "Unable to save profile");
	 return;
	}

	if (typeof window !== "undefined") {
	 window.localStorage.setItem(
		preferenceStorageKey,
		JSON.stringify({
		 dark_mode: profile.dark_mode,
		 notifications: profile.notifications,
		 language: profile.language,
		}),
	 );
	}

	setGooglePictureUrl(result.data?.picture || null);
	setProfileImagePreview(getUserAvatarUrl(result.data));

	setProfile((prev) => ({
	 ...prev,
	 first_name,
	 last_name,
	 full_name: buildFullName(first_name, last_name),
	 email: result.data?.email || prev.email,
	 phone: result.data?.mobile || prev.phone,
	 profile_image: result.data?.profile_image || prev.profile_image,
	 current_password: "",
	 new_password: "",
	 confirm_password: "",
	}));

	setProfileImageFile(null);
	setRemoveProfileImage(false);
	setIsEditing(false);
	setIsSaving(false);
	toast.success("Profile saved");
 };

 if (isLoading) {
	return (
	 <div className="mx-auto flex w-full max-w-6xl items-center justify-center py-20 text-sm font-bold text-gray-500">
		Loading profile...
	 </div>
	);
 }

 return (
	<div className="min-h-screen bg-gray-950 selection:bg-amber-500/30 font-sans pb-24">
	 <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
	 <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between relative z-10">
		<div>
		 <p className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-1">
			Profile
		 </p>
		 <h1 className="text-3xl font-serif font-bold text-white tracking-tight">
			Account profile
		 </h1>
		 <p className="mt-1 text-sm font-medium text-gray-400">
			Manage the essentials for your POS account.
		 </p>
		</div>
		<button
		 type="button"
		 onClick={() => setIsEditing(true)}
		 className="rounded-full border border-gray-800 bg-gray-900 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-gray-800 hover:text-amber-500 shadow-sm"
		>
		 Edit profile
		</button>
	 </header>

     {/* Loyalty & Rewards Section */}
     <section className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 shadow-xl border border-amber-500/20 relative overflow-hidden">
       <div className="absolute top-0 right-0 p-4 opacity-10">
         <Crown className="w-32 h-32 text-amber-500" />
       </div>
       <div className="relative z-10">
         <div className="flex items-center gap-3 mb-2">
           <Award className="w-8 h-8 text-amber-500" />
           <h2 className="text-xl font-bold text-white">Gold Tier Member</h2>
         </div>
         <p className="text-sm text-gray-400 mb-6">You are 150 points away from Platinum Tier!</p>
         
         <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
           <div className="bg-gray-950/50 rounded-2xl p-4 border border-gray-700 backdrop-blur">
             <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Available Points</p>
             <p className="text-3xl font-bold text-amber-500">1,250</p>
             <p className="text-xs text-green-400 mt-1">≈ ₹125 Value</p>
           </div>
           <div className="bg-gray-950/50 rounded-2xl p-4 border border-gray-700 backdrop-blur">
             <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Lifetime Points</p>
             <p className="text-3xl font-bold text-white">8,450</p>
           </div>
           <div className="bg-gray-950/50 rounded-2xl p-4 border border-gray-700 backdrop-blur sm:col-span-2 flex items-center justify-between">
             <div>
               <p className="text-sm font-bold text-white flex items-center gap-2 mb-1">
                 <Gift className="w-4 h-4 text-pink-500" /> Free Dessert Reward
               </p>
               <p className="text-xs text-gray-400">Valid until 30th June</p>
             </div>
             <button className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-gray-950 rounded-full text-xs font-bold transition-colors">
               Redeem
             </button>
           </div>
         </div>
       </div>
     </section>

	 <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr]">
		<section className="rounded-3xl border border-gray-800 bg-gray-900/40 p-8 backdrop-blur-xl shadow-xl">
		 <div className="flex items-center gap-4">
			<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
			 <User className={iconClass} strokeWidth={2} />
			</div>
			<div>
			 <h2 className="text-lg font-serif font-bold text-white">
				Profile header
			 </h2>
			 <p className="text-sm font-medium text-gray-400">
				Visible identity used across the POS.
			 </p>
			</div>
		 </div>

		 <div className="mt-6 flex flex-col gap-5">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center">
			 <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] text-xl font-semibold text-[var(--color-text-muted)]">
				{profileImagePreview ? (
				 // eslint-disable-next-line @next/next/no-img-element
				 <img src={profileImagePreview} alt="Profile" className="h-full w-full object-cover" />
				) : (
				 initials
				)}
				<button
				 type="button"
				 onClick={openProfileImagePicker}
				 className="absolute inset-0 flex cursor-pointer items-center justify-center rounded-full bg-black/0 text-white opacity-0 transition-smooth hover:bg-black/40 hover:opacity-100"
				 aria-label="Change profile picture"
				>
				 <Camera className="h-5 w-5" strokeWidth={1.5} />
				</button>
				<input
				 ref={imageInputRef}
				 type="file"
				 accept="image/*"
				 className="hidden"
				 onChange={handleProfileImageSelect}
				/>
			 </div>
			 <div className="flex flex-col gap-2">
				<label className="text-sm font-medium text-[var(--color-text-secondary)]">
				 Profile picture
				</label>
				<div className="flex flex-wrap gap-3">
				 <button
					type="button"
					onClick={openProfileImagePicker}
					className="rounded-ds-md border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 py-2 text-sm font-semibold text-[var(--color-text-primary)] transition-smooth hover:border-[var(--color-border-hover)] cursor-pointer"
				 >
					{profileImagePreview ? "Change image" : "Upload image"}
				 </button>
				 {(profile.profile_image || profileImageFile) && (
					<button
					 type="button"
					 onClick={() => {
						setProfileImageFile(null);
						setRemoveProfileImage(true);
						setProfileImagePreview(googlePictureUrl ? getMediaUrl(googlePictureUrl) : null);
						updateField("profile_image", null);
						setIsEditing(true);
					 }}
					 className="rounded-ds-md border border-[var(--color-border)] px-4 py-2 text-sm font-semibold text-[var(--color-danger)] transition-smooth hover:border-red-200 hover:bg-red-50"
					>
					 Remove upload
					</button>
				 )}
				</div>
				<p className="text-xs text-[var(--color-text-muted)]">
				 PNG or JPG up to 2MB. Hover the avatar to change.
				</p>
			 </div>
			</div>

			<div className="grid grid-cols-1 gap-4 sm:grid-cols-1 mt-6">
			 <div className="flex flex-col gap-2">
				<label className="text-xs font-bold uppercase tracking-widest text-gray-500 pl-1">
				 Full name
				</label>
				<input
				 type="text"
				 value={profile.full_name}
				 onChange={(e) => updateField("full_name", e.target.value)}
				 disabled={!isEditing}
				 className="w-full rounded-xl border border-gray-800 bg-gray-950 px-4 py-3 text-sm font-medium text-white transition-all focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 disabled:cursor-not-allowed disabled:bg-gray-900/50 disabled:text-gray-500 shadow-inner"
				/>
			 </div>
			</div>
		 </div>
		</section>

		<section className="rounded-3xl border border-gray-800 bg-gray-900/40 p-8 backdrop-blur-xl shadow-xl">
		 <div className="flex items-center gap-4">
			<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
			 <Users className={iconClass} strokeWidth={2} />
			</div>
			<div>
			 <h2 className="text-lg font-serif font-bold text-white">
				Personal & contact
			 </h2>
			 <p className="text-sm font-medium text-gray-400">
				Keep your contact details current.
			 </p>
			</div>
		 </div>

		 <div className="mt-8 grid grid-cols-1 gap-6">
			<div className="flex flex-col gap-2">
			 <label className="text-xs font-bold uppercase tracking-widest text-gray-500 pl-1">
				Full name
			 </label>
			 <div className={fieldShellClass}>
				<input
				 type="text"
				 value={profile.full_name}
				 onChange={(e) => updateField("full_name", e.target.value)}
				 disabled={!isEditing}
				 className={fieldInputClass}
				/>
			 </div>
			</div>
			<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
			 <div className="flex flex-col gap-2">
				<label className="text-xs font-bold uppercase tracking-widest text-gray-500 pl-1">
				 Email address
				</label>
				<div className={fieldShellClass}>
				 <Mail className="h-4 w-4 text-gray-500" strokeWidth={2} />
				 <input
					type="email"
					value={profile.email}
					onChange={(e) => updateField("email", e.target.value)}
					disabled={!isEditing}
					className={fieldInputClass}
				 />
				</div>
			 </div>
			 <div className="flex flex-col gap-2">
				<label className="text-xs font-bold uppercase tracking-widest text-gray-500 pl-1">
				 Phone number
				</label>
				<div className={fieldShellClass}>
				 <Phone className="h-4 w-4 text-gray-500" strokeWidth={2} />
				 <input
					type="tel"
					value={profile.phone}
					onChange={(e) => updateField("phone", e.target.value)}
					disabled={!isEditing}
					className={fieldInputClass}
				 />
				</div>
			 </div>
			</div>
		 </div>
		</section>
	 </div>

	 <div className="grid grid-cols-1 gap-8 mt-8">
		<section className="rounded-3xl border border-gray-800 bg-gray-900/40 p-8 backdrop-blur-xl shadow-xl">
		 <div className="flex items-center gap-4">
			<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
			 <ShieldCheck className={iconClass} strokeWidth={2} />
			</div>
			<div>
			 <h2 className="text-lg font-serif font-bold text-white">
				Account settings
			 </h2>
			 <p className="text-sm font-medium text-gray-400">
				Secure access and password management.
			 </p>
			</div>
		 </div>

		 <div className="mt-8 grid grid-cols-1 gap-6">
			<div className="flex flex-col gap-2">
			 <label className="text-xs font-bold uppercase tracking-widest text-gray-500 pl-1">
				Username
			 </label>
			 <div className={fieldShellClass}>
				<input
				 type="text"
				 value={profile.username}
				 onChange={(e) => updateField("username", e.target.value)}
				 disabled={!isEditing}
				 className={fieldInputClass}
				/>
			 </div>
			</div>
			<div className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-950 px-5 py-4 shadow-inner">
			 <div>
				<p className="text-sm font-bold text-white">
				 Change password
				</p>
				<p className="text-xs font-medium text-gray-500">
				 Update your password using the fields below.
				</p>
			 </div>
			 <button
				type="button"
				disabled={!isEditing}
				className="rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-xs font-bold text-gray-300 transition-all hover:bg-gray-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
			 >
				Manage
			 </button>
			</div>
			 <div className="grid grid-cols-1 gap-6">
			 <div className="flex flex-col gap-2">
				<label className="text-xs font-bold uppercase tracking-widest text-gray-500 pl-1">
				    Current password
				</label>
				<div className={fieldShellClass}>
				 <KeyRound className="h-4 w-4 text-gray-500" strokeWidth={2} />
				 <input
					type="password"
					value={profile.current_password}
					onChange={(e) => updateField("current_password", e.target.value)}
					disabled={!isEditing}
					className={fieldInputClass}
				 />
				</div>
			 </div>
			 <div className="flex flex-col gap-2">
				<label className="text-xs font-bold uppercase tracking-widest text-gray-500 pl-1">
				 New password
				</label>
				<div className={fieldShellClass}>
				 <KeyRound className="h-4 w-4 text-gray-500" strokeWidth={2} />
				 <input
					type="password"
					value={profile.new_password}
					onChange={(e) => updateField("new_password", e.target.value)}
					disabled={!isEditing}
					className={fieldInputClass}
				 />
				</div>
			 </div>
			 <div className="flex flex-col gap-2">
				<label className="text-xs font-bold uppercase tracking-widest text-gray-500 pl-1">
				 Confirm password
				</label>
				<div className={fieldShellClass}>
				 <KeyRound className="h-4 w-4 text-gray-500" strokeWidth={2} />
				 <input
					type="password"
					value={profile.confirm_password}
					onChange={(e) => updateField("confirm_password", e.target.value)}
					disabled={!isEditing}
					className={fieldInputClass}
				 />
				</div>
			 </div>
			</div>
		 </div>
		</section>
	 </div>

	 <section className="rounded-3xl border border-gray-800 bg-gray-900/40 p-8 backdrop-blur-xl shadow-xl mt-8">
		<div className="flex items-center gap-4">
		 <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
			<BadgeCheck className={iconClass} strokeWidth={2} />
		 </div>
		 <div>
			<h2 className="text-lg font-serif font-bold text-white">
			 Preferences
			</h2>
			<p className="text-sm font-medium text-gray-400">
			 Personalize your daily POS experience.
			</p>
		 </div>
		</div>

		<div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
		 <div className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-950 px-5 py-4 shadow-inner">
			<div className="flex items-center gap-3">
			 <Moon className="h-5 w-5 text-gray-500" strokeWidth={2} />
			 <span className="text-sm font-bold text-white">
				Dark mode
			 </span>
			</div>
			<label className="relative inline-flex cursor-pointer items-center">
			 <input
				type="checkbox"
				checked={profile.dark_mode}
				onChange={(e) => updateField("dark_mode", e.target.checked)}
				disabled={!isEditing}
				className="peer sr-only"
			 />
			 <div className="h-6 w-11 rounded-full bg-gray-800 peer-checked:bg-amber-500 transition-colors border border-gray-700" />
			 <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
			</label>
		 </div>

		 <div className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-950 px-5 py-4 shadow-inner">
			<div className="flex items-center gap-3">
			 <Bell className="h-5 w-5 text-gray-500" strokeWidth={2} />
			 <span className="text-sm font-bold text-white">
				Notifications
			 </span>
			</div>
			<label className="relative inline-flex cursor-pointer items-center">
			 <input
				type="checkbox"
				checked={profile.notifications}
				onChange={(e) => updateField("notifications", e.target.checked)}
				disabled={!isEditing}
				className="peer sr-only"
			 />
			 <div className="h-6 w-11 rounded-full bg-gray-800 peer-checked:bg-amber-500 transition-colors border border-gray-700" />
			 <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
			</label>
		 </div>

		 <div className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-950 px-5 py-4 shadow-inner">
			<div className="flex items-center gap-3">
			 <Sun className="h-5 w-5 text-gray-500" strokeWidth={2} />
			 <span className="text-sm font-bold text-white">
				Language
			 </span>
			</div>
			 <div className="relative">
				<select
				 value={profile.language}
				 onChange={(e) => updateField("language", e.target.value)}
				 disabled={!isEditing}
				 className="appearance-none bg-gray-900 border border-gray-700 text-white text-xs font-bold rounded-lg px-3 py-1.5 outline-none focus:border-amber-500 pr-8 disabled:opacity-50 disabled:cursor-not-allowed"
				>
			 <option>English</option>
			 <option>Hindi</option>
			 <option>Tamil</option>
			 <option>Telugu</option>
				</select>
			 </div>
		 </div>
		</div>
	 </section>

	 <div className="sticky bottom-6 z-40 mt-8">
		<div className="flex flex-col gap-4 rounded-2xl border border-amber-500/20 bg-gray-900/90 p-5 shadow-2xl backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
		 <div className="text-sm font-bold text-amber-500 flex items-center gap-2">
			<ShieldCheck className="h-5 w-5" /> Profile changes sync to your account when you save.
		 </div>
		 <div className="flex flex-wrap gap-3">
			<button
			 type="button"
			 onClick={handleCancel}
			 className="rounded-full border border-gray-700 bg-gray-800 px-6 py-2.5 text-sm font-bold text-gray-300 transition-all hover:bg-gray-700 hover:text-white"
			>
			 Cancel
			</button>
			<button
			 type="button"
			 onClick={handleSave}
			 disabled={!isEditing || isSaving}
			 className="rounded-full bg-amber-500 px-8 py-2.5 text-sm font-bold text-gray-950 transition-all hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50 shadow-lg shadow-amber-500/20"
			>
			 {isSaving ? "Saving..." : "Save changes"}
			</button>
		 </div>
		</div>
	 </div>
	 </div>
	</div>
 );
}

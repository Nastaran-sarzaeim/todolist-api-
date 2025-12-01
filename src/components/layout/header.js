import PersianDateHeader from "./persian-date-header";
import ThemeSwitcher from "./theme-switcher";

export default function Header() {
    return (
        <header className="flex justify-between items-center mb-10 bg-shade-3/20 py-4 px-4 md:px-20 sm:px-10">
            <h1 className="text-xl sm:text-3xl font-bold text-main-2 font-bodoni">To Do List</h1>

            <PersianDateHeader />

            <div className="flex gap-2 sm:gap-4 items-center">
                <ThemeSwitcher />

                <img src="/username.svg" alt="username logo" className="w-10 h-10 bg-main-2 rounded-full" />
                <span className="hidden sm:inline text-foreground">Username</span>
            </div>
        </header>
    );
}

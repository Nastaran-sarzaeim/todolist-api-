import ThemeSwitcher from "./theme-switcher";

export default function Header() {
    return (
        <header className="flex justify-between items-center mb-10 bg-light-3/20 py-4 px-20">
            <h1 className="text-3xl font-bold text-main-2 font-bodoni">To Do List</h1>

            <div className="flex gap-4 items-center">
                <ThemeSwitcher />

                <div className="w-10 h-10 bg-main-2 rounded-full"></div>
                <span className="text-foreground">Username</span>
            </div>
        </header>
    );
}

import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
            <div className="flex flex-col items-center gap-4">
                <h1 className="text-2xl font-semibold">
                    {" "}
                    Welcome to Fluent Voice
                </h1>
                <div className="flex  items-center gap-4">
                    <OrganizationSwitcher />
                    <UserButton />
                </div>
                {/* <OrganizationSwitcher afterSwitchOrganizationUrl="/" />
                <UserButton afterSignOutUrl="/" /> */}
            </div>
        </div>
    );
}

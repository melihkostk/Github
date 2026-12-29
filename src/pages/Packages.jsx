import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { PackageCard } from "../components/PackageCard"
import { User } from "../components/User"

export function Packages() {
    return (
        <div className="flex flex-col items-center bg-[#0d1117] min-h-screen">
            <Header />
            <div className="max-w-[80%] w-full mt-2">
                <div className="flex gap-10">
                    <User />
                    <div className="w-[80%] mt-4">
                        <div className="text-center flex flex-col items-center">
                            <svg className="text-center" viewBox="0 0 39.89 40.18" width="56" height="56" xmlns="http://www.w3.org/2000/svg">
                                <polygon fill="#79b8ff" points="19.59 20.19 11.1 25.1 11.1 15.27 19.61 10.36 19.59 20.19" />
                                <path fill="#2088ff" d="M34.16 31.34a1 1 0 0 1-.5-.14l-8.52-4.88a1 1 0 0 1 1-1.73l8.52 4.88A1 1 0 0 1 35 30.83a1 1 0 0 1-.84.51ZM25.64 26.46h0a1 1 0 0 1-1-1L24.7 16a1 1 0 0 1 1-1 1 1 0 0 1 1 1l-.06 9.45a1 1 0 0 1-1 1.01ZM17.37 31.19a1 1 0 0 1-.5-1.87l8.27-4.73a1 1 0 1 1 1 1.73l-8.27 4.74a1 1 0 0 1-.5.13ZM25.66 36.28a1 1 0 0 1-.5-.13l-8.51-4.92a1 1 0 0 1-.5-.86V20.54a1 1 0 0 1 .5-.87l8.51-4.91a1 1 0 0 1 1 0l8.51 4.91a1 1 0 0 1 .5.87v9.83a1 1 0 0 1-.5.86l-8.51 4.92a1 1 0 0 1-.5.13Zm-7.51-6.49 7.51 4.34 7.51-4.34V21.11l-7.51-4.33-7.51 4.33Z" />
                                <path fill="#79b8ff" d="M28.11 41.86l-1.52.87V39a1 1 0 0 0-2 0v3.72L23 41.86a1 1 0 0 0-1.36.36A1 1 0 0 0 22 43.59l3.53 2 3.54-2a1 1 0 0 0 .36-1.37 1 1 0 0 0-1.32-.36Z" transform="translate(-5.57 -5.45)" />
                                <path fill="#79b8ff" d="M42 30.51a1 1 0 0 0-1 1v1.81l-3.34-1.94a1 1 0 0 0-1.37.37 1 1 0 0 0 .37 1.36L39.93 35l-1.49.86a1 1 0 0 0 .5 1.87 1 1 0 0 0 .5-.14l3.53-2V31.51a1 1 0 0 0-.97-1Z" transform="translate(-5.57 -5.45)" />
                                <path fill="#79b8ff" d="M39.44 13.45a1 1 0 0 0-1 1.74l1.49.85-3.5 2a1 1 0 0 0 .5 1.87 1 1 0 0 0 .5-.14L41 17.75v1.82a1 1 0 0 0 2 0V15.49Z" transform="translate(-5.57 -5.45)" />
                                <path fill="#79b8ff" d="M29.11 7.49l-3.54-2L22 7.49a1 1 0 0 0 1 1.73l1.55-.89v3.34a1 1 0 0 0 2 0V8.34l1.52.88a1 1 0 0 0 .49.13 1 1 0 0 0 .51-1.86Z" transform="translate(-5.57 -5.45)" />
                                <path fill="#79b8ff" d="M14.55 18l-3.36-2 1.52-.87a1 1 0 0 0-1-1.74l-3.53 2v4.08a1 1 0 0 0 2 0V17.78l3.36 2a1 1 0 0 0 1.37-.37 1 1 0 0 0-.36-1.41Z" transform="translate(-5.57 -5.45)" />
                                <path fill="#79b8ff" d="M13.34 31.45l-3.16 1.84V31.51a1 1 0 1 0-2 0v4.07l.37.22a1.35 1.35 0 0 0 .26.15l2.9 1.67a1 1 0 0 0 1-1.73L11.19 35l3.16-1.83a1 1 0 1 0-1-1.73Z" transform="translate(-5.57 -5.45)" />
                            </svg>
                            <h1 className="mb-2 text-[2rem] text-[#F0F6FC] font-medium">Get started with GitHub Packages</h1>
                            <p className="text-base text-[#9198a1] mb-10">Safely publish packages, store your packages alongside your code, and share your packages privately with your team.</p>
                        </div>
                        <div>
                            <h2 className="text-xl text-[#9198a1] text-center py-2">Choose a registry</h2>
                            <div className="grid grid-cols-3 gap-4">
                                <PackageCard title="Apache Maven" description="A default package manager used for the Java programming language and the Java runtime environment." />
                                <PackageCard title="NuGet" description="A free and open source package manager used for the Microsoft development platforms including .NET." />
                                <PackageCard title="RubyGems" description="A standard format for distributing Ruby programs and libraries used for the Ruby programming language." />
                                <PackageCard title="npm" description="A package manager for JavaScript, included with Node.js. npm makes it easy for developers to share and reuse code." />
                                <PackageCard title="Containers" description="A single place for your team to manage Docker images and decide who can see and access your images." />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-[80%] w-full">
                <Footer />
            </div>
        </div>
    )
}
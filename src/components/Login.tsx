import qwik from '@/assets/ai.png'
import { GalleryVerticalEnd } from 'lucide-react'
import arthurite from '@/assets/arthurite.png'
import aws from '@/assets/aws.png'
import { LoginForm } from '@/components/login-form'

function Login() {

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
              <GalleryVerticalEnd className="size-4" />
            </div>
            Acme Inc.
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-t from-gray-900 via-gray-600 to-transparent relative hidden lg:block">
        <img
          src={qwik}
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        <div className="absolute top-8 left-8 text-white">
          <h1 className="text-4xl font-light mb-2">Qwik</h1>
        </div>
        <div className="absolute bottom-8 left-8 text-white max-w-md">
          <h2 className="text-white text-2xl md:text-3xl font-light tracking-wide mb-6">THE ALL-IN-ONE AGENTIC CHATBOT</h2>
          <p className="text-sm mb-6 leading-relaxed">
        Revolutionize your workflow with Genie, seamlessly integrating third-party tools and offering versatile cross-platform integration.
          </p>
          <p className="text-lg font-semibold mb-4">Genie: High Speed Testing, Simplified!</p>
          <div className="flex items-center gap-2 text-sm">
        <span>Powered by</span>
        <span className="font-bold">Arthurite</span>
        <img src={arthurite} className="h-6 w-auto" alt="Arthurite" />
              <img src={aws} className="h-7 w-auto" alt="Arthurite" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login;

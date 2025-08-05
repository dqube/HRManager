import { HRIllustration } from '@/assets/hr-illustration'
import { UserAuthForm } from './components/user-auth-form'

export default function SignIn2() {
  return (
    <div className='relative container grid h-svh flex-col items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0'>
      <div className='bg-muted relative hidden h-full flex-col p-10 text-slate-800 lg:flex dark:border-r'>
        <div className='absolute inset-0 bg-slate-50' />
        <div className='relative z-20 flex items-center text-lg font-medium'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 24 24'
            fill='none'
            stroke='#22c55e'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='mr-2 h-6 w-6'
          >
            <path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/>
            <circle cx='9' cy='7' r='4'/>
            <path d='M22 21v-2a4 4 0 0 0-3-3.87'/>
            <path d='M16 3.13a4 4 0 0 1 0 7.75'/>
          </svg>
          HR Manager Pro
        </div>

        <HRIllustration className='relative m-auto' />

        <div className='relative z-20 mt-auto'>
          <blockquote className='space-y-2'>
            <p className='text-lg'>
              &ldquo;HR Manager Pro has revolutionized our human resources 
              management. From recruitment to performance tracking, everything 
              is now streamlined and efficient.&rdquo;
            </p>
            <footer className='text-sm'>Sarah Johnson, HR Director</footer>
          </blockquote>
        </div>
      </div>
      <div className='lg:p-8'>
        <div className='mx-auto flex w-full flex-col justify-center space-y-2 sm:w-[350px]'>
          <div className='flex flex-col space-y-2 text-left'>
            <h1 className='text-2xl font-semibold tracking-tight'>Welcome to HR Manager Pro</h1>
            <p className='text-muted-foreground text-sm'>
              Sign in to access your HR management dashboard <br />
              and streamline your workforce operations
            </p>
          </div>
          <UserAuthForm />
          <p className='text-muted-foreground px-8 text-center text-sm'>
            By clicking login, you agree to our{' '}
            <a
              href='/terms'
              className='hover:text-primary underline underline-offset-4'
            >
              Terms of Service
            </a>{' '}
            and{' '}
            <a
              href='/privacy'
              className='hover:text-primary underline underline-offset-4'
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}

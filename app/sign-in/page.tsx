
import {KovaneLogo} from '@/components/usages/KovaneLogo'
import {LiquidSurface} from '@/components/usages/GlassPanel'
import {GoogleSignInButton} from "@/components/sign-in/Google_Sign_in";
const Page = () => {
    return (
        <>
           <h1><KovaneLogo/><span className="tracking-wide font-display text-text-primary">KOVANE</span></h1>
            <div>
                <LiquidSurface>
                    <GoogleSignInButton/>
                </LiquidSurface>
                <LiquidSurface className="rounded-lg my-2">
                    login credidentials
                </LiquidSurface>
            </div>
        </>
    )
}
export default Page

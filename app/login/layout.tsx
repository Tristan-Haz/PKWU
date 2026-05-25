export const metadata = {
   title: 'Login',
   description: 'jajal',
}


type PropsLayout = {
   children: React.ReactNode
}


const RootLayout = ({ children }: PropsLayout) => {
   return (
       <div>{children}</div>
   )
}


export default RootLayout

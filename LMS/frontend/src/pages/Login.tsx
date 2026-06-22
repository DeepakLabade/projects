
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { useSignupUserMutation } from "@/services/authApi"
import { useState } from "react"

const Login = () => {

  // const [signupUser, {data: signupData, error: signupError, isLoading: signupIsLoading, isSuccess: signupIsSuccess}] = useSignupUserMutation
  // const [signinUser, {data: signinData, error: signinError, isLoading: signinIsLoading, isSuccess: signinIsSuccess}] = useSignipUserMutation

  const [signupInput, setSignupInput] = useState({
    username: "",
    email: "",
    password: ""
  })
  const [signinInput, setSigninInput] = useState({
    username: "",
    password: ""
  })

  function changeInputHandler(e: any, type: string) {
    const {name, value} = e.target
    if(type === "signin") {
      setSigninInput({
        ...signinInput, 
        [name]: value
      })
    } else {
      setSignupInput({
        ...signupInput,
        [name]: value
      })
    }
    console.log(signinInput + " and " + signupInput)
  }
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Tabs defaultValue="signup">
        <TabsList>
          <TabsTrigger value="signup">SignUp</TabsTrigger>
          <TabsTrigger value="signin">SignIn</TabsTrigger>
        </TabsList>
        <TabsContent value="signup">
          <Card>
            <CardHeader>
              <CardTitle>SignUp</CardTitle>
              <CardDescription>
                SignUp in our E-Learning platform
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-3">
                <Label>Username</Label>
                <Input placeholder="Deepak" name="username" onChange={(e) => changeInputHandler(e, "signup")} value={signupInput.username} />
              </div>
              <div className="grid gap-3">
                <Label>Email</Label>
                <Input placeholder="deepak***@gmail.com" onChange={(e) => changeInputHandler(e, "signup")} name="email" value={signupInput.email} />
              </div>
              <div className="grid gap-3">
                <Label>Password</Label>
                <Input placeholder="********" name="password" onChange={(e) => changeInputHandler(e, "signup")} value={signupInput.password} />
              </div>
            </CardContent>
            <CardFooter>
              <Button>SignUp</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="signin">
          <Card>
            <CardHeader>
              <CardTitle>SignIn</CardTitle>
              <CardDescription>
                SignIn in our E-learning platform
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-3">
                <Label>Username</Label>
                <Input type="text" placeholder="Deepak" name="username" onChange={(e) => changeInputHandler(e, "signin")} value={signinInput.username} />
              </div>
              <div className="grid gap-3">
                <Label>Password</Label>
                <Input type="password" placeholder="********" name="password" onChange={(e) => changeInputHandler(e, "signin")} value={signinInput.password} />
              </div>
            </CardContent>
            <CardFooter>
              <Button>SignIn</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Login
<?php

namespace App\Http\Controllers;

use App\Models\User;
use Exception;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Auth\Events\Verified;
use Illuminate\Foundation\Auth\EmailVerificationRequest;

class AuthController extends Controller
{
    public function register(Request $request){

        try{
            $request -> validate([
            'full_name' => 'required|string|max:255',
            'email'=>'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6|confirmed',
            'biography'=> 'nullable|string',
            'background'=> 'nullable|string',
            'description'=>'nullable|string',
        ]);
        $user = User::create([
            'full_name' =>$request->full_name,
            'email' => $request->email,
            'password'=> Hash::make($request->password),
            'biography' => $request->biography,
            'background' => $request->background,
            'description' =>$request->description,
        ]);

        event(new Registered($user));

         return response()->json([
            'message' => 'Registration successful. Check your email for verification link.'
        ], 201);
    }catch (Exception $e) {
        return response() -> json([
            'error' => 'Something went wrong: ' . $e->getMessage()
        ], 500);

    }
    }


    public function verifyEmail(Request $request , $id , $hash){

        $user = User::findorfail($id);
        if(!hash_equals((string)$hash , sha1($user->getEmailForVerification()))){
            return response()->json(['message' => 'Invalid verification link'], 400);
        }

        if($user->hasVerifiedEmail()){
            return response()->json(['message' => 'Email already verified'], 200);
        }
        $user->markEmailAsVerified();

        return response()->json(['message' => 'Email verified successfully'], 200);
    }


    public function login(Request $request ){
        try{
            $request->validate([
                'email' => 'required|string|email',
                'password' => 'required|string',

            ]);

            $credentials = $request->only('email' , 'password');


            if(Auth::attempt($credentials)){
                $user = Auth::user();

                if(!$user ->hasVerifiedEmail() ){
                    return response()->json([
                        'error' => 'Email not verified. Please check your email for verification link.'
                    ], 403);
                }

                $token = $user ->createToken('API TOKEN')->plainTextToken;

                return response()->json([
                    'message' => 'Login successful',
                    'user' => $user,
                    'token' => $token
                ], 200);
            }
               return response()->json([
                'error' => 'Invalid credentials'
            ], 401);
        }catch(Exception $e){
            return response()->json([
                'error' => 'Something went wrong: ' . $e->getMessage()
            ], 500);
        }
    }


    public function resetPassword(Request $request){

    }
}


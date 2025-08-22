<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Exception;
use Illuminate\Http\Request;

class BlogController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
         $blogs = Blog::with('user')->get();
    return response()->json($blogs);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
       try {
         $validated = $request -> validate([
            'title' => 'required|max:255',
            'content'=>'required',
             'date'    => 'nullable|date'
        ]);

        $validated['user_id'] = auth()->id();
        $blogs = Blog::with('user')->get();



        return response()->json([
        'message' => 'Blog created successfully',
        'data'    => $blog
    ], 201);
       }catch (Exception $e){
        return response() -> json([
            'error' => 'Something went wrong: ' . $e->getMessage()
        ], 500);
       }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}

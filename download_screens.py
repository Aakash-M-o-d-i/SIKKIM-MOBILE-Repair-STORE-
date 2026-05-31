import os
import subprocess
import sys

screens = [
    {
        "name": "1_home",
        "html_url": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1MjY5ZGIyN2E5OTUwMjJkNGViZjRlMjVhNTIyEgsSBxDCrI6_rRMYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDIyNzgzNTAxODI0NzUyMTkw&filename=&opi=89354086",
        "img_url": "https://lh3.googleusercontent.com/aida/ADBb0ugL2Q6q5S2yQcQ2cfmW6966kGldpaLGtBALI0fpwapP62-0HppojhmrpJZkYbDdDqFEAJWTFV2p5nXTOAX8jHjf-apwgTyLAE5-455f2YKPtRHDtxoy5jNIn6WJRtq-YOQZpOhJu_F2zQ8eW2w55e11h_N9ESRUnuaN9kiwTRIoU03rd-w9wWMRMGS3Izuy7W5LWWTz98RVTHTt5K3EtLp_6Am8lkM48DrvUkfpPAIE7mJB7f0YNzufEt4"
    },
    {
        "name": "2_contact_us_with_full_map",
        "html_url": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2Y1ZDlhNmE3MjdiNzQ4Y2E4YzA2MWZjYmI0ZGI4NDZkEgsSBxDCrI6_rRMYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDIyNzgzNTAxODI0NzUyMTkw&filename=&opi=89354086",
        "img_url": "https://lh3.googleusercontent.com/aida/ADBb0uixgb2zADuwYp1uqyh4EwM6-pUhdzOBof2P8NVo4zPmkqpq_rRC-d1x_9Y_TATvWMwV23ma1y4lGGhz7GuE7WhCrzw9XSfsaw1E0e82oOvN8ufuw3VQIm_fj8rYmJV5s2naU5u8tC0FGqhPBWVPusZ8OpkZkYobsUaISeW1pFjhlYhYBppeMSdk_mozL2U9uDRGz8zzwqr_2CcL3r1Y68l3kFwTpq4kAtibrUtNFjM3BHOLwJoXJ7mPAQ"
    },
    {
        "name": "3_contact_us",
        "html_url": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1MjY5Y2I3ZmI5NmQwOTI1YzIxNDdjMDk1NTJhEgsSBxDCrI6_rRMYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDIyNzgzNTAxODI0NzUyMTkw&filename=&opi=89354086",
        "img_url": "https://lh3.googleusercontent.com/aida/ADBb0uhOGiPhRqyDwgs6bIK9BK4tVeeifHFy56lfW8yyL1Mi4yll1hiW58VJsufH5_-GpmY4x7TaBW-VRm5jWWKOeH7T1AG6uru2dXrc0Rtslx29nbbsoE_NWs-LhvXIJxT3if38p1RW7BC3UDKAcfjUyXj1pxVmOtbl4KjwfDI7ePDTlgRr3UT7W-tDM-gVPE_mUOX4dpZGj8vh9MWyc9xzceSMze5IyHhnBu5KLlh310xAtL5IuOQ31H4JWnU"
    },
    {
        "name": "4_about_us",
        "html_url": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1MjY5ZGY2ZTU0YTAwNTQ5ZDFmMGUxMDIzZmE5EgsSBxDCrI6_rRMYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDIyNzgzNTAxODI0NzUyMTkw&filename=&opi=89354086",
        "img_url": "https://lh3.googleusercontent.com/aida/ADBb0ug1F5KveyGahxq4E2q6fWT_YRQhB6KDkH-jwp-qIHqiPg05ztB3wq7rrC_vwArsdyHg6YUJVK68O324zYZNjNcGMpIzFO3EtFnP93v43qg0bZ9jzDPE9rRVatdUWclRFE8sXr00Sc5nBX5bqQoGo9cH-xWei47qJfNMjEONn0Peb1EBU7fEL_RpogR9PQHjGJbZsoa7tAckCo9FLL5ovt-srBSxxr7w8x76zGYauMKz1wXKMZLoMLR9Fg"
    },
    {
        "name": "5_our_services",
        "html_url": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1MjY5ZGI2ZTNjNTgwNTc2MDEzNTEyMDAxMjdhEgsSBxDCrI6_rRMYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDIyNzgzNTAxODI0NzUyMTkw&filename=&opi=89354086",
        "img_url": "https://lh3.googleusercontent.com/aida/ADBb0ugPoH5-sXKM-tMF1KhloRDRM7NCRCumBXMbA5xObabE3f4Na2AKfUevktwy0l7hlSz1cHo3sJ4toj8RpKMp4VgO9Vpl6V2IdTwmxR5LOeTblsHiGY5sSLOxVEhAl-Z_pgw5vNJHFs86ardxoFUPCLEksWHQ9NIOu_UFQ_2XG5Ag1pMYfTvm1FbpdETgSy8fVs4rOitSkiN2wGv_skUxcv-yEkmhB7lFUu55r6GlaA7NWYa8VzpDfiSFBs4"
    },
    {
        "name": "6_landing_page",
        "html_url": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1MjY5ZGI2MWE3YWEwOTI1YzM1MzRiMGY4NzFmEgsSBxDCrI6_rRMYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDIyNzgzNTAxODI0NzUyMTkw&filename=&opi=89354086",
        "img_url": "https://lh3.googleusercontent.com/aida/ADBb0ujiti5gtYU6teN7W01QMuaVK_g0gGTItFiBXIYMOpY3OHPv3i_AUR2W2H9SnO_AA-OiXJ_pJLyK68KSMruikbVyn3mNipM8K9CIhE4KmejgVGX9YWhkSVcn_mAKAXtU5OQTGJx--7m8ZJ1J_rX_HlwmSLD3K3-sMmo76FJJxf0p93YzWb0DAKKH8RernonPMG-lzmT0EJ6DTBN6DMEqLRv4oiP1MAZ2nbazrIBGUj_9sUPnxYTL5X25rrc"
    },
    {
        "name": "7_gallery",
        "html_url": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1MjY5ZGY3ZmRmZGUwNTRjZTdjY2ZjMmE4YjIyEgsSBxDCrI6_rRMYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDIyNzgzNTAxODI0NzUyMTkw&filename=&opi=89354086",
        "img_url": "https://lh3.googleusercontent.com/aida/ADBb0uj2_nNT1HkNGv1Mnoczji0km0FOyD94PuZYtjfqfWbm3SEjJDk9qS1WRKij0Ax9n-Nm6BDz1aCu6YzJhCg-uJKYLKHTGzTlvNQ_JiNFtGZTaWB7a5PPGOUOMEOrSG4Jn-pwiNS_BCP9N6OPhTm9a7Hwl5ZkunGBqImgmeAWvaOg3ZNaX_Dy27P_A7kmhUNq07o7QYpzLEaLB27nDHH-bKPZglnx8WQ7YOoH7jlVbJmVHfG6GeY9Exnc5-4"
    },
    {
        "name": "8_shop",
        "html_url": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1MjY5ZGI3OWNiYTYwMmQzYzVlODk5MTk4ZDJhEgsSBxDCrI6_rRMYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDIyNzgzNTAxODI0NzUyMTkw&filename=&opi=89354086",
        "img_url": "https://lh3.googleusercontent.com/aida/ADBb0uh3ADZ4jfu8pKY9_GbD2JzfKUZ8XYTGWiTHAnNPE08yf8yTI0FwO2HXg7jMtpxm6HO-s32vyqogQ_jMaI5aB6qyhuoCKquGBpu3Vzy5CHjuHEyzxWq0l1ayrUnTuLGL8a1IxSUfEI5zObEimK1zSw0-EZA0zMj33Uu0DvvgehD2ccC9UPxyOWlaU6EL_fjcuTstOgV31mmqGy4KSPbVFDYWSsVJmuyMiEh9h4erGB4o8kjJ5wxdlr8ZrA"
    }
]

os.makedirs("screens", exist_ok=True)

print("Starting screen downloads...")
for index, screen in enumerate(screens, 1):
    name = screen["name"]
    html_file = f"screens/{name}.html"
    img_file = f"screens/{name}.png"
    
    print(f"\n[{index}/{len(screens)}] Processing '{name}'...")
    
    # Download HTML
    print(f"  Downloading HTML to {html_file}...")
    try:
        subprocess.run(["curl", "-L", "-o", html_file, screen["html_url"]], check=True)
        print(f"  Successfully downloaded HTML ({os.path.getsize(html_file)} bytes)")
    except Exception as e:
        print(f"  Error downloading HTML: {e}")
        
    # Download Screenshot Image
    print(f"  Downloading image to {img_file}...")
    try:
        subprocess.run(["curl", "-L", "-o", img_file, screen["img_url"]], check=True)
        print(f"  Successfully downloaded image ({os.path.getsize(img_file)} bytes)")
    except Exception as e:
        print(f"  Error downloading image: {e}")

print("\nAll downloads finished!")

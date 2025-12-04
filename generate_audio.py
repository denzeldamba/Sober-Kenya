import asyncio
import edge_tts
import os

# Voice Options:
# "en-KE-AsiliaNeural" (Female, Kenyan English)
# "en-KE-ChilembaNeural" (Male, Kenyan English)

stories = [
    {
        "filename": "story1.mp3",
        "voice": "en-KE-ChilembaNeural", # Male voice
        "text": "It started as just 'one for the road' after Friday classes at the Student Centre. But soon, Friday turned into Thursday, then Wednesday. I missed my CATs, my grades tanked, and I almost lost my scholarship. The hardest part wasn't stopping the drinking; it was admitting that I wasn't studying anymore, I was just recovering from the night before. Reclaiming my future meant admitting I had lost control of my present."
    },
    {
        "filename": "story2.mp3",
        "voice": "en-KE-AsiliaNeural", # Female voice
        "text": "In Nairobi, if you don't have a drink in your hand, people ask if you're sick. It’s the default setting. I felt isolated when I first stopped. I thought I’d lose all my friends. And honestly? I lost some. But the ones who stayed were the real ones. I realized I didn't need liquid courage to be interesting. I just needed to be myself."
    },
    {
        "filename": "story3.mp3",
        "voice": "en-KE-ChilembaNeural", # Male voice
        "text": "I used to look at the 1192 helpline number and think, 'That's for addicts, not me.' I was just... having fun, right? But when I woke up in a clinic in Westlands not knowing how I got there, I knew the fun was over. Calling that number was terrifying, but it was the first time I felt like I wasn't fighting this thing alone."
    }
]

output_folder = "public/audio"
if not os.path.exists(output_folder):
    os.makedirs(output_folder)

async def generate_all():
    print("Generating High-Quality Kenyan Neural Audio...")
    
    for story in stories:
        communicate = edge_tts.Communicate(story["text"], story["voice"])
        save_path = os.path.join(output_folder, story["filename"])
        
        await communicate.save(save_path)
        print(f"✅ Generated {story['filename']} using {story['voice']}")

if __name__ == "__main__":
    asyncio.run(generate_all())
// Helper script to check which audio files exist and which are missing
import { readdir } from 'fs/promises';
import { existsSync } from 'fs';
import { podcasts } from './src/data/podcasts.js';

async function checkAudioFiles() {
  const audioDir = './public/audio';
  const existingFiles = [];
  const missingFiles = [];

  // Get all audio files from podcast data
  const allAudioFiles = [];
  podcasts.forEach(podcast => {
    if (podcast.episodes) {
      podcast.episodes.forEach(ep => {
        if (ep.audioUrl) {
          allAudioFiles.push({
            filename: ep.audioUrl,
            podcast: podcast.name,
            episode: ep.title
          });
        }
      });
    }
  });

  // Check which files exist
  for (const file of allAudioFiles) {
    const filePath = `${audioDir}/${file.filename}`;
    if (existsSync(filePath)) {
      existingFiles.push(file);
    } else {
      missingFiles.push(file);
    }
  }

  // Print results
  console.log('\n📊 Audio Files Status\n');
  console.log(`✅ Found: ${existingFiles.length} files`);
  console.log(`❌ Missing: ${missingFiles.length} files\n`);

  if (existingFiles.length > 0) {
    console.log('✅ Existing files:');
    existingFiles.forEach(file => {
      console.log(`   ✓ ${file.filename} - ${file.podcast}`);
    });
  }

  if (missingFiles.length > 0) {
    console.log('\n❌ Missing files:');
    missingFiles.forEach(file => {
      console.log(`   ✗ ${file.filename} - ${file.podcast} (${file.episode})`);
    });
  }

  console.log('\n');
}

checkAudioFiles().catch(console.error);


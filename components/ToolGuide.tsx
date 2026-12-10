import Link from 'next/link';
const guides:Record<string,{related:string;sections:string[][]}>={
  "words-to-audio": {
    "related": "/tools/voiceover-script-calculator",
    "sections": [
      [
        "What this tool helps you plan",
        "Use this calculator to estimate narration duration before committing to a recording or generation workflow. The inputs are word count, speaking rate and extra pause minutes. It is designed for planning, not for measuring a completed recording. Start with a representative project rather than an unusually short sample. Keep a note of the values you enter so that you can repeat the calculation after editing your script or changing your export settings. A useful estimate is one you can explain to another person and revise when your assumptions change."
      ],
      [
        "How to use the calculator",
        "Count only words that will be spoken, then enter that count. Select a pace based on a timed reading rather than the fastest rate you can manage. Enter extra silence separately if it is not already included in the measured pace. The result updates as you change the fields. Begin with the example values if you are unfamiliar with the units, then replace them with your own figures. Change one input at a time to understand its effect. If a required rate or duration is zero, enter a positive value before interpreting the result. Do not treat an empty or zero result as proof that your project requires no resources."
      ],
      [
        "How the calculation works",
        "Divide words by words per minute and add pause minutes. A 750-word script at 150 WPM with half a minute of additional silence takes 5.5 minutes. The calculation uses the values you supply rather than retrieving a quote or inspecting an audio file. Rounding is intended to make the result easier to read. Keep the underlying units consistent when transferring the result into a spreadsheet or production brief. Where the result is an upper limit, round conservatively rather than assuming the displayed rounded number is an exact safe threshold."
      ],
      [
        "Worked example",
        "A 1,200-word explainer at 120 WPM takes ten minutes; at 160 WPM it takes 7.5 minutes. The difference is 2.5 minutes, not a change in script length. Try reproducing this example with the fields above. Next, change the input that is most uncertain in your own project and observe the difference. This is a mathematical illustration, not a claim about a particular voice model or a measured FlashTTS performance result. It gives you a repeatable starting point for discussing the project with an editor or collaborator."
      ],
      [
        "Common mistakes to avoid",
        "Expand numbers and abbreviations into their spoken forms. A written date can be one token but several spoken words. Dialogue labels and stage directions may never be spoken. Another mistake is mixing values taken from different versions of a project. A draft script, a revised script and a final export may represent different workloads. Record which version you are estimating. If you copy values from a provider's documentation, check the billing period and the units beside the number rather than relying on the headline alone."
      ],
      [
        "Make your estimate more realistic",
        "Use a timed reading of 150 words to calibrate pace. If it takes 75 seconds, your measured rate is 120 WPM. Do not add the same pauses twice. Keep the measured value and the original assumption side by side. If they differ, revise the assumption before planning a larger batch. For work that varies substantially between projects, calculate a conservative scenario as well as a typical one. The difference between the two scenarios is a useful indication of how much flexibility your schedule or budget may need."
      ],
      [
        "Practical production use case",
        "A video editor can reserve a separate opening and closing segment, then compare narration time with the remaining timeline. Write down the target, the calculator inputs and the result in your project notes. Share those notes with anyone responsible for the next production step. If the result conflicts with a delivery requirement, revise the relevant input or change the production plan rather than ignoring the constraint. Recalculate when the script, export specification or publishing schedule changes."
      ],
      [
        "Limitations and interpretation",
        "This calculator cannot hear your voice or predict the prosody of a speech model. Languages without whitespace-separated words require a suitable counting method. The result should be checked against the actual finished work. A planning estimate cannot substitute for listening to a recording, checking a file in your editor or reviewing a provider's current terms. Do not assume that a numerical result establishes commercial rights, accessibility compliance or suitability for a particular distribution platform. Those requirements need separate verification."
      ],
      [
        "Frequently asked questions",
        "Should I count punctuation as words? No. Count spoken words, but remember punctuation can introduce pauses. Can I reuse an estimate for another project? Yes, provided you update the inputs to reflect the new project. Keep the same units so that comparisons remain meaningful. Is the result a guarantee? No. It is a calculation based on your assumptions. Use actual measurements wherever possible and update the estimate when you learn something new about your workflow."
      ],
      [
        "Before you publish or hand off the project",
        "Save the final script or export settings alongside your estimate. Check that the numbers correspond to the latest version, and record any assumptions that remain uncertain. Ask the person receiving the work whether they need a different unit or format. After completing the project, compare the actual result with your estimate and note the reason for any discrepancy. This simple feedback process helps you improve future planning without relying on generic averages or unsupported promises. If you need a different calculation, use the related tool below rather than forcing this result to answer a question it was not designed for."
      ]
    ]
  },
  "audio-file-size-calculator": {
    "related": "/tools/audio-bitrate-calculator",
    "sections": [
      [
        "What this tool helps you plan",
        "Use this calculator to estimate audio storage before committing to a recording or generation workflow. The inputs are duration in minutes and bitrate in kilobits per second. It is designed for planning, not for measuring a completed recording. Start with a representative project rather than an unusually short sample. Keep a note of the values you enter so that you can repeat the calculation after editing your script or changing your export settings. A useful estimate is one you can explain to another person and revise when your assumptions change."
      ],
      [
        "How to use the calculator",
        "Enter the total duration including silence. Enter the target bitrate from the export dialog, not the sample rate. For uncompressed PCM, calculate the equivalent bitrate from sample rate, bit depth and channels. The result updates as you change the fields. Begin with the example values if you are unfamiliar with the units, then replace them with your own figures. Change one input at a time to understand its effect. If a required rate or duration is zero, enter a positive value before interpreting the result. Do not treat an empty or zero result as proof that your project requires no resources."
      ],
      [
        "How the calculation works",
        "Multiply minutes by 60 and bitrate, then divide by 8,000 for decimal MB. Five minutes at 192 kbps is 7.2 MB. The calculation uses the values you supply rather than retrieving a quote or inspecting an audio file. Rounding is intended to make the result easier to read. Keep the underlying units consistent when transferring the result into a spreadsheet or production brief. Where the result is an upper limit, round conservatively rather than assuming the displayed rounded number is an exact safe threshold."
      ],
      [
        "Worked example",
        "A 30-minute episode at 128 kbps is 28.8 MB; at 320 kbps it is 72 MB. A mono 44.1 kHz 16-bit PCM stream has a bitrate of 705.6 kbps. Try reproducing this example with the fields above. Next, change the input that is most uncertain in your own project and observe the difference. This is a mathematical illustration, not a claim about a particular voice model or a measured FlashTTS performance result. It gives you a repeatable starting point for discussing the project with an editor or collaborator."
      ],
      [
        "Common mistakes to avoid",
        "Do not confuse kilobits with kilobytes. Eight bits make one byte. Stereo PCM uses twice the data of mono PCM at the same sample rate and bit depth. Another mistake is mixing values taken from different versions of a project. A draft script, a revised script and a final export may represent different workloads. Record which version you are estimating. If you copy values from a provider's documentation, check the billing period and the units beside the number rather than relying on the headline alone."
      ],
      [
        "Make your estimate more realistic",
        "Check whether your export uses constant or variable bitrate. With variable bitrate, use an estimated average and measure the final file after encoding. Keep the measured value and the original assumption side by side. If they differ, revise the assumption before planning a larger batch. For work that varies substantially between projects, calculate a conservative scenario as well as a typical one. The difference between the two scenarios is a useful indication of how much flexibility your schedule or budget may need."
      ],
      [
        "Practical production use case",
        "A podcast producer can multiply the estimated episode size by the number of episodes retained, then budget separately for source recordings and backups. Write down the target, the calculator inputs and the result in your project notes. Share those notes with anyone responsible for the next production step. If the result conflicts with a delivery requirement, revise the relevant input or change the production plan rather than ignoring the constraint. Recalculate when the script, export specification or publishing schedule changes."
      ],
      [
        "Limitations and interpretation",
        "Metadata, artwork and container headers add bytes. Decimal MB and binary MiB are different units; a file manager may report a different number. The result should be checked against the actual finished work. A planning estimate cannot substitute for listening to a recording, checking a file in your editor or reviewing a provider's current terms. Do not assume that a numerical result establishes commercial rights, accessibility compliance or suitability for a particular distribution platform. Those requirements need separate verification."
      ],
      [
        "Frequently asked questions",
        "Does a larger file always sound better? No. Encoding settings and source quality matter; increasing bitrate cannot restore missing detail. Can I reuse an estimate for another project? Yes, provided you update the inputs to reflect the new project. Keep the same units so that comparisons remain meaningful. Is the result a guarantee? No. It is a calculation based on your assumptions. Use actual measurements wherever possible and update the estimate when you learn something new about your workflow."
      ],
      [
        "Before you publish or hand off the project",
        "Save the final script or export settings alongside your estimate. Check that the numbers correspond to the latest version, and record any assumptions that remain uncertain. Ask the person receiving the work whether they need a different unit or format. After completing the project, compare the actual result with your estimate and note the reason for any discrepancy. This simple feedback process helps you improve future planning without relying on generic averages or unsupported promises. If you need a different calculation, use the related tool below rather than forcing this result to answer a question it was not designed for."
      ]
    ]
  },
  "voiceover-script-calculator": {
    "related": "/tools/words-to-audio",
    "sections": [
      [
        "What this tool helps you plan",
        "Use this calculator to estimate script word budget before committing to a recording or generation workflow. The inputs are target minutes, non-speech minutes and words per minute. It is designed for planning, not for measuring a completed recording. Start with a representative project rather than an unusually short sample. Keep a note of the values you enter so that you can repeat the calculation after editing your script or changing your export settings. A useful estimate is one you can explain to another person and revise when your assumptions change."
      ],
      [
        "How to use the calculator",
        "Enter the full video runtime, then subtract time reserved for music, demonstrations or titles using the non-speech field. Enter a realistic speaking rate for your audience. The result updates as you change the fields. Begin with the example values if you are unfamiliar with the units, then replace them with your own figures. Change one input at a time to understand its effect. If a required rate or duration is zero, enter a positive value before interpreting the result. Do not treat an empty or zero result as proof that your project requires no resources."
      ],
      [
        "How the calculation works",
        "Multiply the remaining minutes by WPM and round down to whole words. Ten minutes minus one minute at 150 WPM gives 1,350 words. The calculation uses the values you supply rather than retrieving a quote or inspecting an audio file. Rounding is intended to make the result easier to read. Keep the underlying units consistent when transferring the result into a spreadsheet or production brief. Where the result is an upper limit, round conservatively rather than assuming the displayed rounded number is an exact safe threshold."
      ],
      [
        "Worked example",
        "For a 60-second tutorial with 12 seconds of silent demonstration, enter one minute and 0.2 minutes of non-speech. At 150 WPM the budget is 120 words. Try reproducing this example with the fields above. Next, change the input that is most uncertain in your own project and observe the difference. This is a mathematical illustration, not a claim about a particular voice model or a measured FlashTTS performance result. It gives you a repeatable starting point for discussing the project with an editor or collaborator."
      ],
      [
        "Common mistakes to avoid",
        "Do not write to the exact maximum if the script still needs revision. Leave room for difficult names, emphasis and transitions. Another mistake is mixing values taken from different versions of a project. A draft script, a revised script and a final export may represent different workloads. Record which version you are estimating. If you copy values from a provider's documentation, check the billing period and the units beside the number rather than relying on the headline alone."
      ],
      [
        "Make your estimate more realistic",
        "Read the introduction and one technical passage aloud. If the technical passage is slower, use a conservative rate or plan those segments separately. Keep the measured value and the original assumption side by side. If they differ, revise the assumption before planning a larger batch. For work that varies substantially between projects, calculate a conservative scenario as well as a typical one. The difference between the two scenarios is a useful indication of how much flexibility your schedule or budget may need."
      ],
      [
        "Practical production use case",
        "A tutorial writer can allocate the word budget among the introduction, explanation, demonstration and conclusion before drafting. Write down the target, the calculator inputs and the result in your project notes. Share those notes with anyone responsible for the next production step. If the result conflicts with a delivery requirement, revise the relevant input or change the production plan rather than ignoring the constraint. Recalculate when the script, export specification or publishing schedule changes."
      ],
      [
        "Limitations and interpretation",
        "The tool assumes a single average rate. If non-speech time exceeds the target, the result is zero, not a negative word count. The result should be checked against the actual finished work. A planning estimate cannot substitute for listening to a recording, checking a file in your editor or reviewing a provider's current terms. Do not assume that a numerical result establishes commercial rights, accessibility compliance or suitability for a particular distribution platform. Those requirements need separate verification."
      ],
      [
        "Frequently asked questions",
        "Can I use the result for subtitles? It helps estimate narration length, but subtitle reading speed and line breaks need a separate review. Can I reuse an estimate for another project? Yes, provided you update the inputs to reflect the new project. Keep the same units so that comparisons remain meaningful. Is the result a guarantee? No. It is a calculation based on your assumptions. Use actual measurements wherever possible and update the estimate when you learn something new about your workflow."
      ],
      [
        "Before you publish or hand off the project",
        "Save the final script or export settings alongside your estimate. Check that the numbers correspond to the latest version, and record any assumptions that remain uncertain. Ask the person receiving the work whether they need a different unit or format. After completing the project, compare the actual result with your estimate and note the reason for any discrepancy. This simple feedback process helps you improve future planning without relying on generic averages or unsupported promises. If you need a different calculation, use the related tool below rather than forcing this result to answer a question it was not designed for."
      ]
    ]
  },
  "tts-character-counter": {
    "related": "/tools/tts-cost-calculator",
    "sections": [
      [
        "What this tool helps you plan",
        "Use this calculator to estimate text metering before committing to a recording or generation workflow. The inputs are the exact text you intend to submit. It is designed for planning, not for measuring a completed recording. Start with a representative project rather than an unusually short sample. Keep a note of the values you enter so that you can repeat the calculation after editing your script or changing your export settings. A useful estimate is one you can explain to another person and revise when your assumptions change."
      ],
      [
        "How to use the calculator",
        "Paste the final script into the text area. Compare Unicode code points, UTF-16 units, UTF-8 bytes and whitespace-separated words. Match the displayed measure to your provider's billing documentation. The result updates as you change the fields. Begin with the example values if you are unfamiliar with the units, then replace them with your own figures. Change one input at a time to understand its effect. If a required rate or duration is zero, enter a positive value before interpreting the result. Do not treat an empty or zero result as proof that your project requires no resources."
      ],
      [
        "How the calculation works",
        "The browser counts code points by iterating the string, UTF-16 units by string length, and bytes by UTF-8 encoding. These are distinct measures, not interchangeable credits. The calculation uses the values you supply rather than retrieving a quote or inspecting an audio file. Rounding is intended to make the result easier to read. Keep the underlying units consistent when transferring the result into a spreadsheet or production brief. Where the result is an upper limit, round conservatively rather than assuming the displayed rounded number is an exact safe threshold."
      ],
      [
        "Worked example",
        "The text A followed by a single smiling emoji has two code points, three UTF-16 units and five UTF-8 bytes. A space adds another unit and byte. Try reproducing this example with the fields above. Next, change the input that is most uncertain in your own project and observe the difference. This is a mathematical illustration, not a claim about a particular voice model or a measured FlashTTS performance result. It gives you a repeatable starting point for discussing the project with an editor or collaborator."
      ],
      [
        "Common mistakes to avoid",
        "Accented letters may be represented as a single code point or a base letter plus a combining mark. Visually identical text can therefore have different counts. Another mistake is mixing values taken from different versions of a project. A draft script, a revised script and a final export may represent different workloads. Record which version you are estimating. If you copy values from a provider's documentation, check the billing period and the units beside the number rather than relying on the headline alone."
      ],
      [
        "Make your estimate more realistic",
        "Compare the counter against a small actual request and the provider's usage dashboard. Check whether markup, line breaks or failed requests are billed. Keep the measured value and the original assumption side by side. If they differ, revise the assumption before planning a larger batch. For work that varies substantially between projects, calculate a conservative scenario as well as a typical one. The difference between the two scenarios is a useful indication of how much flexibility your schedule or budget may need."
      ],
      [
        "Practical production use case",
        "A multilingual creator can compare the byte and code-point totals before selecting a service that meters UTF-8 bytes. Write down the target, the calculator inputs and the result in your project notes. Share those notes with anyone responsible for the next production step. If the result conflicts with a delivery requirement, revise the relevant input or change the production plan rather than ignoring the constraint. Recalculate when the script, export specification or publishing schedule changes."
      ],
      [
        "Limitations and interpretation",
        "The counter does not know provider-specific credit multipliers, normalization or grapheme clusters. It does not send a synthesis request. The result should be checked against the actual finished work. A planning estimate cannot substitute for listening to a recording, checking a file in your editor or reviewing a provider's current terms. Do not assume that a numerical result establishes commercial rights, accessibility compliance or suitability for a particular distribution platform. Those requirements need separate verification."
      ],
      [
        "Frequently asked questions",
        "Are spaces included? Yes, the character and byte measures include spaces and line breaks; the word count treats whitespace as a separator. Can I reuse an estimate for another project? Yes, provided you update the inputs to reflect the new project. Keep the same units so that comparisons remain meaningful. Is the result a guarantee? No. It is a calculation based on your assumptions. Use actual measurements wherever possible and update the estimate when you learn something new about your workflow."
      ],
      [
        "Before you publish or hand off the project",
        "Save the final script or export settings alongside your estimate. Check that the numbers correspond to the latest version, and record any assumptions that remain uncertain. Ask the person receiving the work whether they need a different unit or format. After completing the project, compare the actual result with your estimate and note the reason for any discrepancy. This simple feedback process helps you improve future planning without relying on generic averages or unsupported promises. If you need a different calculation, use the related tool below rather than forcing this result to answer a question it was not designed for."
      ]
    ]
  },
  "audiobook-length-calculator": {
    "related": "/tools/words-to-audio",
    "sections": [
      [
        "What this tool helps you plan",
        "Use this calculator to estimate audiobook runtime and production workload before committing to a recording or generation workflow. The inputs are manuscript words, speaking rate, pause overhead and production factor. It is designed for planning, not for measuring a completed recording. Start with a representative project rather than an unusually short sample. Keep a note of the values you enter so that you can repeat the calculation after editing your script or changing your export settings. A useful estimate is one you can explain to another person and revise when your assumptions change."
      ],
      [
        "How to use the calculator",
        "Count the manuscript words that will actually be narrated. Exclude layout artifacts and include spoken chapter headings. Enter a measured pace, additional pause percentage and your estimated labor hours per finished hour. The result updates as you change the fields. Begin with the example values if you are unfamiliar with the units, then replace them with your own figures. Change one input at a time to understand its effect. If a required rate or duration is zero, enter a positive value before interpreting the result. Do not treat an empty or zero result as proof that your project requires no resources."
      ],
      [
        "How the calculation works",
        "Divide words by WPM and 60, then multiply by one plus pause percentage divided by 100. Multiply finished hours by the production factor to estimate labor. The calculation uses the values you supply rather than retrieving a quote or inspecting an audio file. Rounding is intended to make the result easier to read. Keep the underlying units consistent when transferring the result into a spreadsheet or production brief. Where the result is an upper limit, round conservatively rather than assuming the displayed rounded number is an exact safe threshold."
      ],
      [
        "Worked example",
        "A 60,000-word book at 150 WPM takes 6.67 hours before pauses. With 10 percent overhead it takes 7.33 hours; a factor of three gives 22 production hours. Try reproducing this example with the fields above. Next, change the input that is most uncertain in your own project and observe the difference. This is a mathematical illustration, not a claim about a particular voice model or a measured FlashTTS performance result. It gives you a repeatable starting point for discussing the project with an editor or collaborator."
      ],
      [
        "Common mistakes to avoid",
        "A finished hour is not a working hour. Proofreading, pronunciation corrections, retakes and export checks can take additional time. Another mistake is mixing values taken from different versions of a project. A draft script, a revised script and a final export may represent different workloads. Record which version you are estimating. If you copy values from a provider's documentation, check the billing period and the units beside the number rather than relying on the headline alone."
      ],
      [
        "Make your estimate more realistic",
        "Time a representative chapter with dialogue and unfamiliar names. Use the measured result to revise the pace and avoid double-counting pauses. Keep the measured value and the original assumption side by side. If they differ, revise the assumption before planning a larger batch. For work that varies substantially between projects, calculate a conservative scenario as well as a typical one. The difference between the two scenarios is a useful indication of how much flexibility your schedule or budget may need."
      ],
      [
        "Practical production use case",
        "An author can use the production estimate to schedule chapter reviews and reserve time for corrections before a release date. Write down the target, the calculator inputs and the result in your project notes. Share those notes with anyone responsible for the next production step. If the result conflicts with a delivery requirement, revise the relevant input or change the production plan rather than ignoring the constraint. Recalculate when the script, export specification or publishing schedule changes."
      ],
      [
        "Limitations and interpretation",
        "The estimate cannot guarantee distributor acceptance, audio quality or a specific production schedule. Different chapters can have different pacing. The result should be checked against the actual finished work. A planning estimate cannot substitute for listening to a recording, checking a file in your editor or reviewing a provider's current terms. Do not assume that a numerical result establishes commercial rights, accessibility compliance or suitability for a particular distribution platform. Those requirements need separate verification."
      ],
      [
        "Frequently asked questions",
        "Should I include front matter? Include only the front and back matter that will actually be spoken in the finished audiobook. Can I reuse an estimate for another project? Yes, provided you update the inputs to reflect the new project. Keep the same units so that comparisons remain meaningful. Is the result a guarantee? No. It is a calculation based on your assumptions. Use actual measurements wherever possible and update the estimate when you learn something new about your workflow."
      ],
      [
        "Before you publish or hand off the project",
        "Save the final script or export settings alongside your estimate. Check that the numbers correspond to the latest version, and record any assumptions that remain uncertain. Ask the person receiving the work whether they need a different unit or format. After completing the project, compare the actual result with your estimate and note the reason for any discrepancy. This simple feedback process helps you improve future planning without relying on generic averages or unsupported promises. If you need a different calculation, use the related tool below rather than forcing this result to answer a question it was not designed for."
      ]
    ]
  },
  "audio-bitrate-calculator": {
    "related": "/tools/audio-file-size-calculator",
    "sections": [
      [
        "What this tool helps you plan",
        "Use this calculator to estimate bitrate budget before committing to a recording or generation workflow. The inputs are maximum file size in decimal MB and duration in minutes. It is designed for planning, not for measuring a completed recording. Start with a representative project rather than an unusually short sample. Keep a note of the values you enter so that you can repeat the calculation after editing your script or changing your export settings. A useful estimate is one you can explain to another person and revise when your assumptions change."
      ],
      [
        "How to use the calculator",
        "Enter the upload size limit and the complete audio duration. Use decimal MB consistently. Read the resulting maximum average bitrate and select a supported export setting below it. The result updates as you change the fields. Begin with the example values if you are unfamiliar with the units, then replace them with your own figures. Change one input at a time to understand its effect. If a required rate or duration is zero, enter a positive value before interpreting the result. Do not treat an empty or zero result as proof that your project requires no resources."
      ],
      [
        "How the calculation works",
        "Multiply MB by 8,000 and divide by duration in seconds. Ten MB for ten minutes gives about 133.33 kbps before overhead. The calculation uses the values you supply rather than retrieving a quote or inspecting an audio file. Rounding is intended to make the result easier to read. Keep the underlying units consistent when transferring the result into a spreadsheet or production brief. Where the result is an upper limit, round conservatively rather than assuming the displayed rounded number is an exact safe threshold."
      ],
      [
        "Worked example",
        "A 25 MB limit for 30 minutes gives approximately 111.11 kbps. A 96 kbps export would use about 21.6 MB before metadata. Try reproducing this example with the fields above. Next, change the input that is most uncertain in your own project and observe the difference. This is a mathematical illustration, not a claim about a particular voice model or a measured FlashTTS performance result. It gives you a repeatable starting point for discussing the project with an editor or collaborator."
      ],
      [
        "Common mistakes to avoid",
        "The result is a ceiling, not a recommended quality setting. Choose a codec and bitrate that preserve intelligibility while fitting the limit. Another mistake is mixing values taken from different versions of a project. A draft script, a revised script and a final export may represent different workloads. Record which version you are estimating. If you copy values from a provider's documentation, check the billing period and the units beside the number rather than relying on the headline alone."
      ],
      [
        "Make your estimate more realistic",
        "Reserve room for artwork, tags and container overhead. Encode a sample, then inspect the actual complete file size before uploading. Keep the measured value and the original assumption side by side. If they differ, revise the assumption before planning a larger batch. For work that varies substantially between projects, calculate a conservative scenario as well as a typical one. The difference between the two scenarios is a useful indication of how much flexibility your schedule or budget may need."
      ],
      [
        "Practical production use case",
        "A course creator can estimate the maximum bitrate for each lesson when the hosting platform imposes a per-file upload limit. Write down the target, the calculator inputs and the result in your project notes. Share those notes with anyone responsible for the next production step. If the result conflicts with a delivery requirement, revise the relevant input or change the production plan rather than ignoring the constraint. Recalculate when the script, export specification or publishing schedule changes."
      ],
      [
        "Limitations and interpretation",
        "Variable bitrate can exceed the estimated average. The calculator does not encode audio or assess sound quality. The result should be checked against the actual finished work. A planning estimate cannot substitute for listening to a recording, checking a file in your editor or reviewing a provider's current terms. Do not assume that a numerical result establishes commercial rights, accessibility compliance or suitability for a particular distribution platform. Those requirements need separate verification."
      ],
      [
        "Frequently asked questions",
        "Can I use this for video? Only as an audio budget. Video streams and container overhead need their own share of the total file size. Can I reuse an estimate for another project? Yes, provided you update the inputs to reflect the new project. Keep the same units so that comparisons remain meaningful. Is the result a guarantee? No. It is a calculation based on your assumptions. Use actual measurements wherever possible and update the estimate when you learn something new about your workflow."
      ],
      [
        "Before you publish or hand off the project",
        "Save the final script or export settings alongside your estimate. Check that the numbers correspond to the latest version, and record any assumptions that remain uncertain. Ask the person receiving the work whether they need a different unit or format. After completing the project, compare the actual result with your estimate and note the reason for any discrepancy. This simple feedback process helps you improve future planning without relying on generic averages or unsupported promises. If you need a different calculation, use the related tool below rather than forcing this result to answer a question it was not designed for."
      ]
    ]
  },
  "tts-cost-calculator": {
    "related": "/tools/tts-character-counter",
    "sections": [
      [
        "What this tool helps you plan",
        "Use this calculator to estimate monthly voice generation budget before committing to a recording or generation workflow. The inputs are characters per script, scripts per month, attempts, monthly fee and allowance. It is designed for planning, not for measuring a completed recording. Start with a representative project rather than an unusually short sample. Keep a note of the values you enter so that you can repeat the calculation after editing your script or changing your export settings. A useful estimate is one you can explain to another person and revise when your assumptions change."
      ],
      [
        "How to use the calculator",
        "Enter the character count of a representative script, then the number of scripts planned each month. Enter the average number of generation attempts including the first attempt. Use the actual monthly fee and allowance from your provider. The result updates as you change the fields. Begin with the example values if you are unfamiliar with the units, then replace them with your own figures. Change one input at a time to understand its effect. If a required rate or duration is zero, enter a positive value before interpreting the result. Do not treat an empty or zero result as proof that your project requires no resources."
      ],
      [
        "How the calculation works",
        "Multiply characters by scripts and attempts. Divide the monthly fee by estimated usage and multiply by 1,000 only when usage fits the entered allowance. The calculation uses the values you supply rather than retrieving a quote or inspecting an audio file. Rounding is intended to make the result easier to read. Keep the underlying units consistent when transferring the result into a spreadsheet or production brief. Where the result is an upper limit, round conservatively rather than assuming the displayed rounded number is an exact safe threshold."
      ],
      [
        "Worked example",
        "Twenty scripts of 5,000 characters with two attempts use 200,000 characters. A hypothetical $10 plan covering that volume costs $0.05 per thousand used characters. Try reproducing this example with the fields above. Next, change the input that is most uncertain in your own project and observe the difference. This is a mathematical illustration, not a claim about a particular voice model or a measured FlashTTS performance result. It gives you a repeatable starting point for discussing the project with an editor or collaborator."
      ],
      [
        "Common mistakes to avoid",
        "Do not confuse cost per used character with cost per included character. Unused credits raise the effective cost of the content you actually generate. Another mistake is mixing values taken from different versions of a project. A draft script, a revised script and a final export may represent different workloads. Record which version you are estimating. If you copy values from a provider's documentation, check the billing period and the units beside the number rather than relying on the headline alone."
      ],
      [
        "Make your estimate more realistic",
        "Review a small batch of completed projects to estimate retakes. If five scripts require seven total attempts, the average is 1.4 attempts per script. Keep the measured value and the original assumption side by side. If they differ, revise the assumption before planning a larger batch. For work that varies substantially between projects, calculate a conservative scenario as well as a typical one. The difference between the two scenarios is a useful indication of how much flexibility your schedule or budget may need."
      ],
      [
        "Practical production use case",
        "An agency can estimate each client's monthly usage separately and combine those totals before selecting a shared subscription. Write down the target, the calculator inputs and the result in your project notes. Share those notes with anyone responsible for the next production step. If the result conflicts with a delivery requirement, revise the relevant input or change the production plan rather than ignoring the constraint. Recalculate when the script, export specification or publishing schedule changes."
      ],
      [
        "Limitations and interpretation",
        "The tool excludes taxes, overage charges, rollover, model multipliers and per-request limits. It is not a checkout quote. The result should be checked against the actual finished work. A planning estimate cannot substitute for listening to a recording, checking a file in your editor or reviewing a provider's current terms. Do not assume that a numerical result establishes commercial rights, accessibility compliance or suitability for a particular distribution platform. Those requirements need separate verification."
      ],
      [
        "Frequently asked questions",
        "What happens when I exceed the allowance? The tool reports the excess and withholds effective cost because the extra charges are unknown. Can I reuse an estimate for another project? Yes, provided you update the inputs to reflect the new project. Keep the same units so that comparisons remain meaningful. Is the result a guarantee? No. It is a calculation based on your assumptions. Use actual measurements wherever possible and update the estimate when you learn something new about your workflow."
      ],
      [
        "Before you publish or hand off the project",
        "Save the final script or export settings alongside your estimate. Check that the numbers correspond to the latest version, and record any assumptions that remain uncertain. Ask the person receiving the work whether they need a different unit or format. After completing the project, compare the actual result with your estimate and note the reason for any discrepancy. This simple feedback process helps you improve future planning without relying on generic averages or unsupported promises. If you need a different calculation, use the related tool below rather than forcing this result to answer a question it was not designed for."
      ]
    ]
  }
};
export default function ToolGuide({kind}:{kind:string}){const guide=guides[kind];if(!guide)return null;return <article className="max-w-3xl mx-auto space-y-8 leading-7 text-slate-700"><h2 className="text-3xl font-bold text-slate-900">Complete usage guide</h2><nav aria-label="Guide contents" className="border rounded-xl p-5"><h3 className="font-bold mb-2">On this page</h3><ul className="space-y-1">{guide.sections.map(([heading],i)=><li key={heading}><a className="underline" href={'#guide-'+i}>{heading}</a></li>)}</ul></nav>{guide.sections.map(([heading,body],i)=><section key={heading} id={'guide-'+i} className="scroll-mt-24 space-y-3"><h3 className="text-2xl font-bold text-slate-900">{heading}</h3><p>{body}</p></section>)}<Link className="underline" href={guide.related}>Open the related calculator</Link></article>}

function createAIButton() {
    const button = document.createElement('div');
    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3';
    button.style.marginRight = '8px';
    button.innerHTML = 'AI Reply';
    button.setAttribute('role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI Reply');
    return button;
}

function getEmailContent() {
    const selectors = ['.h7', '.a3s.aiL', '.gmail_quote', '[role="presentation"]'];
    for (const selector of selectors) {
        const element = document.querySelector(selector);
        if (element) {
            // Success: Found content, return it
            return element.innerText.trim();
        }
    }
    return ''; // Return empty string if no content is found after checking ALL selectors
}

function findComposeToolbar() {
    const selectors = ['.aDh', '.btC', '[role="dialog"]', '.gU.Up'];
    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if (toolbar) {
            // Success: Found toolbar, return it
            return toolbar;
        }
    }
    return null; // Only return null after the loop finishes checking ALL selectors
}

function injectButton() {
    // Check if the button is already there to avoid duplicates
    const existingButton = document.querySelector('.ai-reply-button');
    if (existingButton) {
        console.log('Reply button already exists. Skipping injection.');
        return;
    }

    const toolbar = findComposeToolbar();
    if (!toolbar) {
        console.log('Compose toolbar not found.');
        return;
    }

    console.log("Toolbar found, injecting button.");
    const button = createAIButton();
    button.classList.add('ai-reply-button');

    button.addEventListener('click', async () => {
        try {
            button.innerHTML = "Generating...";
            button.style.pointerEvents = 'none'; // Disable clicking while generating
            
            const emailContent = getEmailContent();
            const response = await fetch('http://localhost:8089/api/email/generates', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    emailContent: emailContent,
                    tone: "professional"
                })
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const aiReply = await response.text();

            const composebox = document.querySelector('[role="textbox"][g_editable="true"]');
            if (composebox) {
                composebox.focus();
                document.execCommand('insertText', false, aiReply);
            } else {
                console.error('Compose box not found.');
            }

        } catch (error) {
            console.error('Error generating AI reply:', error);
        } finally {
            button.innerHTML = 'AI Reply';
            button.style.pointerEvents = 'auto'; // Re-enable button
        }
    });

    toolbar.insertBefore(button, toolbar.firstChild);
}

const observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);
        const hasComposeElements = addedNodes.some(node => 
            node.nodeType === Node.ELEMENT_NODE && 
            (node.matches('.aDh, .btC, [role="dialog"]') || node.querySelector('.aDh, .btC, [role="dialog"]'))
        );
        
        if (hasComposeElements) {
            console.log('Compose elements detected.');
            setTimeout(injectButton, 500);
        }
    }
});

observer.observe(document.body, { childList: true, subtree: true });